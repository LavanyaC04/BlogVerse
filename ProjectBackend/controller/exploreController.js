const Blog = require('../model/Blog');
const Comment = require('../model/Comment');

// Get single blog (explore - published only)
exports.getSingleBlog = async (req, res) => {
  try {
    const { blogId } = req.params;

    const blog = await Blog.findOneAndUpdate(
      { _id: blogId, status: 'published' },
      { $inc: { views: 1 } },
      { new: true }
    ).populate('author', 'name avatar bio');

    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    // Comments are embedded on Blog; optionally could use Comment model
    res.json({ blog });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Like blog
exports.likeBlog = async (req, res) => {
  try {
    const userId = req.userId;
    const { blogId } = req.params;

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    const alreadyLiked = blog.likes.some((id) => id.toString() === userId);
    if (alreadyLiked) {
      blog.likes = blog.likes.filter((id) => id.toString() !== userId);
    } else {
      blog.likes.push(userId);
    }

    await blog.save();

    res.json({ 
      message: alreadyLiked ? 'Blog unliked' : 'Blog liked',
      blog,
      liked: !alreadyLiked
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all blogs (explore) - published only
exports.getAllBlogs = async (req, res) => {
  try {
    const { category, search, sort = '-createdAt', page = 1, limit = 10 } = req.query;

    const query = { status: 'published' };
    if (category) query.category = category;
    if (search && typeof search === 'string' && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: regex },
        { content: regex },
        { tags: regex },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit) || 0;
    const limitNum = parseInt(limit) || 10;

    const blogs = await Blog.find(query)
      .populate('author', 'name avatar')
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    const total = await Blog.countDocuments(query);

    res.json({
      blogs,
      total,
      pages: Math.ceil(total / limitNum),
      currentPage: parseInt(page) || 1,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get trending blogs for explore
exports.getTrendingBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ status: 'published' })
      .populate('author', 'name avatar')
      .sort({ views: -1 })
      .limit(10);

    res.json({ trending: blogs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get blogs by tag
exports.getBlogsByTag = async (req, res) => {
  try {
    const { tag } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const blogs = await Blog.find({ status: 'published', tags: new RegExp(tag, 'i') })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Blog.countDocuments({ status: 'published', tags: new RegExp(tag, 'i') });

    res.json({
      blogs,
      pagination: { current: page, total: Math.ceil(total / limit), totalBlogs: total },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add comment to blog
exports.addComment = async (req, res) => {
  try {
    const userId = req.userId;
    const { blogId } = req.params;
    const { comment } = req.body;

    if (!comment || comment.trim() === '') {
      return res.status(400).json({ error: 'Comment cannot be empty' });
    }

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    const newComment = new Comment({ blogId, userId, comment });
    await newComment.save();

    res.status(201).json({ 
      message: 'Comment added successfully',
      comment: newComment 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete comment
exports.deleteComment = async (req, res) => {
  try {
    const userId = req.userId;
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    // Check if user owns the comment
    if (comment.userId.toString() !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await Comment.findByIdAndDelete(commentId);

    res.json({ message: 'Comment deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
