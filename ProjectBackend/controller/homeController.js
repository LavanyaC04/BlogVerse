const Blog = require('../model/Blog');
const User = require('../model/User');

// Get home stats
exports.getHomeStats = async (req, res) => {
  try {
    const userId = req.userId;
    
    const blogCount = await Blog.countDocuments({ author: userId });
    const totalViews = await Blog.aggregate([
      { $match: { author: new (require('mongoose')).Types.ObjectId(userId) } },
      { $group: { _id: null, totalViews: { $sum: '$views' } } }
    ]);
    
    const likeCountResult = await Blog.aggregate([
      { $match: { author: new (require('mongoose')).Types.ObjectId(userId) } },
      { $group: { _id: null, totalLikes: { $sum: { $size: '$likes' } } } }
    ]);
    const likeCount = likeCountResult[0]?.totalLikes || 0;

    res.json({
      stats: {
        blogsPublished: blogCount,
        totalViews: totalViews[0]?.totalViews || 0,
        likesAndComments: likeCount,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get recent activity
exports.getRecentActivity = async (req, res) => {
  try {
    const userId = req.userId;
    
    const blogs = await Blog.find({ author: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title createdAt');

    const activity = blogs.map(blog => ({
      type: 'published',
      blog: blog.title,
      date: blog.createdAt
    }));

    res.json({ recentActivity: activity });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get trending blogs
exports.getTrendingBlogs = async (req, res) => {
  try {
    const trendingBlogs = await Blog.find({ status: 'published' })
      .populate('author', 'name')
      .sort({ views: -1 })
      .limit(10)
      .select('title author views');

    res.json({ trendingBlogs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get recent blogs (from all users)
exports.getRecentBlogs = async (req, res) => {
  try {
    const recentBlogs = await Blog.find({ status: 'published' })
      .populate('author', 'name')
      .sort({ createdAt: -1 })
      .limit(10)
      .select('title author excerpt views likes tags createdAt');

    res.json({ recentBlogs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get feed from followed users
exports.getFollowingFeed = async (req, res) => {
  try {
    const userId = req.userId;
    const Follow = require('../model/Follow');

    // Find users I follow
    const follows = await Follow.find({ followerId: userId }).select('followingId');
    const followingIds = follows.map(f => f.followingId);

    // Get blogs from these users
    const blogs = await Blog.find({ 
      author: { $in: followingIds },
      status: 'published'
    })
    .populate('author', 'name avatar')
    .sort({ createdAt: -1 })
    .limit(20)
    .select('title author excerpt views likes tags createdAt');

    res.json({ blogs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
