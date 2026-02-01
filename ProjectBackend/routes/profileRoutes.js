const express = require('express');
const profileController = require('../controller/profileController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/profile - current user profile
router.get('/', authMiddleware, profileController.getProfile);
router.put('/', authMiddleware, profileController.updateProfile);
router.get('/stats', authMiddleware, profileController.getUserStats);
// GET /api/profile/:userId/blogs - get a user's blogs (userId in params)
router.get('/:userId/blogs', profileController.getUserBlogs);

module.exports = router;
