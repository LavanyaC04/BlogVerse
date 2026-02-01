const User = require('../model/User');

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ profile: user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update user profile (only update provided fields)
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const updates = {};
    const allowed = ['name', 'bio', 'skills', 'location', 'avatar'];
    allowed.forEach((key) => {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    const user = await User.findByIdAndUpdate(userId, { $set: updates }, { new: true }).select(
      '-password'
    );

    res.json({
      message: 'Profile updated successfully',
      profile: user,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user stats
exports.getUserStats = async (req, res) => {
  try {
    const userId = req.userId;
    const Blog = require('../model/Blog');
    const Follow = require('../model/Follow');

    const blogsWritten = await Blog.countDocuments({ author: userId });
    const followers = await Follow.countDocuments({ followingId: userId });
    const following = await Follow.countDocuments({ followerId: userId });
    
    const totalLikes = await Blog.aggregate([
      { $match: { author: new (require('mongoose')).Types.ObjectId(userId) } },
      { $group: { _id: null, totalLikes: { $sum: { $size: '$likes' } } } }
    ]);

    res.json({
      stats: {
        blogsWritten,
        followers,
        following,
        totalLikes: totalLikes[0]?.totalLikes || 0
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user's blogs (by userId in params - public profile)
exports.getUserBlogs = async (req, res) => {
  try {
    const { userId } = req.params;
    const Blog = require('../model/Blog');

    const blogs = await Blog.find({ author: userId, status: 'published' })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .select('title content excerpt views likes tags createdAt');

    res.json({ blogs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
