const User = require('../model/User');
const Follow = require('../model/Follow');
const Blog = require('../model/Blog');
const { createNotification } = require('./notificationController');
const { getIo } = require('../socket');

// Get user by id (public profile)
exports.getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user's followers
exports.getFollowers = async (req, res) => {
  try {
    const { userId } = req.params;
    const follows = await Follow.find({ followingId: userId })
      .populate('followerId', 'name email avatar bio')
      .sort({ createdAt: -1 });

    const followers = follows.map((f) => f.followerId);
    res.json({ followers });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Follow a user
exports.followUser = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const { userId: targetUserId } = req.params;

    if (currentUserId === targetUserId) {
      return res.status(400).json({ error: 'Cannot follow yourself' });
    }

    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    const existing = await Follow.findOne({ followerId: currentUserId, followingId: targetUserId });
    if (existing) {
      return res.status(400).json({ error: 'Already following this user' });
    }

    const follow = new Follow({ followerId: currentUserId, followingId: targetUserId });
    await follow.save();

    // Create notification
    await createNotification(
      targetUserId,
      'follower',
      `started following you`,
      null,
      currentUserId
    );

    try {
      getIo().to(`user_${targetUserId}`).emit('new_follower', {
        followerId: currentUserId
      });
    } catch (_) {
      // Socket.io not initialized; skip emit
    }

    res.status(201).json({ message: 'User followed successfully', follow });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Unfollow a user
exports.unfollowUser = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const { userId: targetUserId } = req.params;

    const follow = await Follow.findOneAndDelete({
      followerId: currentUserId,
      followingId: targetUserId,
    });

    if (!follow) {
      return res.status(404).json({ error: 'Follow relationship not found' });
    }

    res.json({ message: 'User unfollowed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get users I follow
exports.getFollowing = async (req, res) => {
  try {
    const { userId } = req.params;
    const follows = await Follow.find({ followerId: userId })
      .populate('followingId', 'name email avatar bio')
      .sort({ createdAt: -1 });

    const following = follows.map((f) => f.followingId);
    res.json({ following });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Search users
exports.searchUsers = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.trim() === '') {
      return res.json({ users: [] });
    }

    const regex = new RegExp(query.trim(), 'i');
    const users = await User.find({
      $or: [{ name: regex }, { email: regex }],
    }).select('name email avatar bio').limit(20);

    res.json({ users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
