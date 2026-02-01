const express = require('express');
const userController = require('../controller/userController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// More specific routes first
router.get('/search', userController.searchUsers);
router.get('/:userId/followers', userController.getFollowers);
router.get('/:userId/following', userController.getFollowing);
router.post('/:userId/follow', authMiddleware, userController.followUser);
router.post('/:userId/unfollow', authMiddleware, userController.unfollowUser);
router.get('/:id', userController.getUser);

module.exports = router;
