const Blog = require('../model/Blog');

// Get user's blogs (optional status: all | published | draft)
exports.getMyBlogs = async (req, res) => {
  try {
    const userId = req.userId;
    const { sort = '-createdAt', page = 1, limit = 10, status = 'all' } = req.query;

    const query = { author: userId };
    if (status === 'published') query.status = 'published';
    if (status === 'draft') query.status = 'draft';

    const skip = (parseInt(page) - 1) * parseInt(limit) || 0;
    const limitNum = parseInt(limit) || 10;

    const blogs = await Blog.find(query)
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

// Get user's drafts
exports.getDrafts = async (req, res) => {
  try {
    const userId = req.userId;

    const drafts = await Blog.find({ author: userId, status: 'draft' })
      .sort({ createdAt: -1 });

    res.json({ drafts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get published blogs
exports.getPublished = async (req, res) => {
  try {
    const userId = req.userId;

    const published = await Blog.find({ author: userId, status: 'published' })
      .sort({ createdAt: -1 });

    res.json({ published });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get blog stats for user
exports.getMyBlogStats = async (req, res) => {
  try {
    const userId = req.userId;

    const totalBlogs = await Blog.countDocuments({ author: userId });
    const totalViews = await Blog.aggregate([
      { $match: { author: new (require('mongoose')).Types.ObjectId(userId) } },
      { $group: { _id: null, totalViews: { $sum: '$views' } } }
    ]);

    const totalLikes = await Blog.aggregate([
      { $match: { author: new (require('mongoose')).Types.ObjectId(userId) } },
      { $group: { _id: null, totalLikes: { $sum: { $size: '$likes' } } } }
    ]);

    res.json({
      stats: {
        totalBlogs,
        totalViews: totalViews[0]?.totalViews || 0,
        totalLikes: totalLikes[0]?.totalLikes || 0,
        avgViewsPerBlog: totalBlogs > 0 ? Math.round((totalViews[0]?.totalViews || 0) / totalBlogs) : 0
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
