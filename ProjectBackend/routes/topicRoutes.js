const express = require('express');
const topicController = require('../controller/topicController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', topicController.getAllTopics);
router.get('/followed', authMiddleware, topicController.getFollowedTopics);
// GET /api/topics/:topicName/blogs - must come before /:id
router.get('/:topicName/blogs', topicController.getBlogsByTopic);
// GET /api/topics/:id - topic by MongoDB id or name
router.get('/:id', topicController.getTopicByIdOrName);
router.post('/:id/follow', authMiddleware, topicController.followTopic);
router.post('/:id/unfollow', authMiddleware, topicController.unfollowTopic);

module.exports = router;
