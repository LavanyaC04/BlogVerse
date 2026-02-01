const express = require('express');
const homeController = require('../controller/homeController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/stats', authMiddleware, homeController.getHomeStats);
router.get('/activity', authMiddleware, homeController.getRecentActivity);
router.get('/trending', homeController.getTrendingBlogs);
router.get('/recent', homeController.getRecentBlogs);
router.get('/following', authMiddleware, homeController.getFollowingFeed);

module.exports = router;
