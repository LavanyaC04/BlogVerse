const Topic = require('../model/Topic');
const TopicFollow = require('../model/TopicFollow');
const Blog = require('../model/Blog');

// Get all topics
exports.getAllTopics = async (req, res) => {
  try {
    const topics = await Topic.find().sort({ blogCount: -1 });
    res.json({ topics });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single topic by id or name (frontend api.topics.getById(id))
exports.getTopicByIdOrName = async (req, res) => {
  try {
    const { id } = req.params;
    let topic = await Topic.findById(id);
    if (!topic) {
      topic = await Topic.findOne({ name: id });
    }
    if (!topic) {
      return res.status(404).json({ error: 'Topic not found' });
    }
    res.json({ topic });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get blogs by topic (by topic name)
exports.getBlogsByTopic = async (req, res) => {
  try {
    const { topicName } = req.params;

    const blogs = await Blog.find({ category: topicName, status: 'published' })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 });

    res.json({ blogs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Follow topic (auth required)
exports.followTopic = async (req, res) => {
  try {
    const userId = req.userId;
    const { id: topicId } = req.params;

    const topic = await Topic.findById(topicId);
    if (!topic) {
      return res.status(404).json({ error: 'Topic not found' });
    }

    const existing = await TopicFollow.findOne({ userId, topicId });
    if (existing) {
      return res.status(400).json({ error: 'Already following this topic' });
    }

    const follow = new TopicFollow({ userId, topicId });
    await follow.save();

    res.status(201).json({ message: 'Topic followed successfully', follow });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Unfollow topic (auth required)
exports.unfollowTopic = async (req, res) => {
  try {
    const userId = req.userId;
    const { id: topicId } = req.params;

    const follow = await TopicFollow.findOneAndDelete({ userId, topicId });

    if (!follow) {
      return res.status(404).json({ error: 'Topic follow not found' });
    }

    res.json({ message: 'Topic unfollowed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get followed topics for user
exports.getFollowedTopics = async (req, res) => {
  try {
    const userId = req.userId;
    const follows = await TopicFollow.find({ userId }).populate('topicId');
    const topics = follows.map(f => f.topicId).filter(Boolean);
    res.json({ topics });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
