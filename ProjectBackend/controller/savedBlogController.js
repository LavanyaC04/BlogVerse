const SavedBlog = require('../model/SavedBlog');
const Blog = require('../model/Blog');

// Get all saved blogs for user
exports.getSavedBlogs = async (req, res) => {
  try {
    const userId = req.userId;
    
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const savedBlogs = await SavedBlog.find({ userId })
      .populate({
        path: 'blogId',
        populate: { path: 'author', select: 'name avatar' },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const blogs = savedBlogs.map((save) => save.blogId).filter(Boolean);

    res.json({ savedBlogs: blogs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Save a blog
exports.saveBlog = async (req, res) => {
  try {
    const userId = req.userId;
    const { blogId } = req.body;

    // Check if blog exists
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    // Check if already saved
    const existing = await SavedBlog.findOne({ userId, blogId });
    if (existing) {
      return res.status(400).json({ error: 'Blog already saved' });
    }

    const savedBlog = new SavedBlog({ userId, blogId });
    await savedBlog.save();

    res.status(201).json({ 
      message: 'Blog saved successfully',
      savedBlog 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Remove saved blog - :id can be SavedBlog._id (record id) or blogId
exports.removeSavedBlog = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    // Try by SavedBlog _id first (frontend unsave passes saved record id)
    let savedBlog = await SavedBlog.findOneAndDelete({ _id: id, userId });
    if (!savedBlog) {
      // Fallback: treat id as blogId
      savedBlog = await SavedBlog.findOneAndDelete({ userId, blogId: id });
    }

    if (!savedBlog) {
      return res.status(404).json({ error: 'Saved blog not found' });
    }

    res.json({ message: 'Blog removed from saved' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Check if blog is saved
exports.isBlogSaved = async (req, res) => {
  try {
    const userId = req.userId;
    const { blogId } = req.params;

    const saved = await SavedBlog.findOne({ userId, blogId });

    res.json({ isSaved: !!saved });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
