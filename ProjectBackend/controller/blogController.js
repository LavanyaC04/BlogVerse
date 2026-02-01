const Blog = require('../model/Blog');
const User = require('../model/User');
const { getIo } = require('../socket');

// Create Blog
exports.createBlog = async (req, res) => {
  try {
    const { title, content, excerpt, tags, category, status } = req.body;
    const { userId } = req.user;

    const blog = new Blog({
      title,
      content,
      excerpt: excerpt || content.substring(0, 150),
      author: userId,
      tags: tags || [],
      category: category || 'General',
      status: status || 'draft',
      image: req.file ? `/uploads/${req.file.filename}` : null,
    });

    await blog.save();
    await blog.populate('author', 'name email avatar');

    try {
      getIo().emit('new_blog_created', blog);
    } catch (_) {
      // Socket.io not initialized; skip emit
    }

    res.status(201).json({
      message: 'Blog created successfully',
      blog,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Blogs with Pagination
exports.getAllBlogs = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const blogs = await Blog.find({ status: 'published' })
      .populate('author', 'name email avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Blog.countDocuments({ status: 'published' });

    res.json({
      blogs,
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        totalBlogs: total,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Single Blog (drafts only visible to author)
exports.getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.userId;

    let blog = await Blog.findById(id)
      .populate('author', 'name email avatar bio location')
      .populate('comments.user', 'name avatar');

    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    if (blog.status === 'draft') {
      const authorId = (blog.author?._id || blog.author)?.toString?.() || blog.author?.toString?.();
      const isAuthor = currentUserId && authorId === currentUserId;
      if (!isAuthor) {
        return res.status(404).json({ error: 'Blog not found' });
      }
    } else {
      blog = await Blog.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true })
        .populate('author', 'name email avatar bio location')
        .populate('comments.user', 'name avatar');
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Blog
exports.updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, excerpt, tags, category, status } = req.body;
    const { userId } = req.user;

    let blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    if (blog.author.toString() !== userId) {
      return res.status(403).json({ error: 'Not authorized to update this blog' });
    }

    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.excerpt = excerpt || blog.excerpt;
    blog.tags = tags || blog.tags;
    blog.category = category || blog.category;
    blog.status = status || blog.status;

    if (req.file) {
      blog.image = `/uploads/${req.file.filename}`;
    }

    await blog.save();
    await blog.populate('author', 'name email avatar');

    res.json({
      message: 'Blog updated successfully',
      blog,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Blog
exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.user;

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    if (blog.author.toString() !== userId) {
      return res.status(403).json({ error: 'Not authorized to delete this blog' });
    }

    await Blog.findByIdAndDelete(id);

    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Like Blog
exports.likeBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.user;

    let blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    const likeIndex = blog.likes.findIndex((id) => id.toString() === userId);

    if (likeIndex > -1) {
      blog.likes.splice(likeIndex, 1);
    } else {
      blog.likes.push(userId);
    }

    await blog.save();

    res.json({
      message: likeIndex > -1 ? 'Like removed' : 'Blog liked',
      likes: blog.likes.length,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add Comment
exports.addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { comment } = req.body;
    const { userId } = req.user;

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    blog.comments.push({
      user: userId,
      comment,
    });

    await blog.save();
    await blog.populate('comments.user', 'name avatar');

    const newComment = blog.comments[blog.comments.length - 1];

    try {
      getIo().to(`blog_${id}`).emit('new_comment_added', {
        blogId: id,
        comment: newComment
      });
    } catch (_) {
      // Socket.io not initialized; skip emit
    }

    res.json({
      message: 'Comment added successfully',
      comments: blog.comments,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Search Blogs
exports.searchBlogs = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || typeof query !== 'string' || !query.trim()) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const blogs = await Blog.find({
      status: 'published',
      $or: [
        { title: { $regex: query.trim(), $options: 'i' } },
        { content: { $regex: query.trim(), $options: 'i' } },
        { tags: { $in: [new RegExp(query.trim(), 'i')] } },
      ],
    })
      .populate('author', 'name email avatar')
      .limit(20);

    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Blogs by Category
exports.getBlogsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const blogs = await Blog.find({ category, status: 'published' })
      .populate('author', 'name email avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Blog.countDocuments({ category, status: 'published' });

    res.json({
      blogs,
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        totalBlogs: total,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
