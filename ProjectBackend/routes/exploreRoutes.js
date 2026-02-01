const express = require('express');
const exploreController = require('../controller/exploreController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/explore - paginated explore blogs
router.get('/', exploreController.getAllBlogs);
router.get('/trending', exploreController.getTrendingBlogs);
router.get('/tag/:tag', exploreController.getBlogsByTag);
router.get('/:blogId', exploreController.getSingleBlog);
router.put('/:blogId/like', authMiddleware, exploreController.likeBlog);
router.post('/:blogId/comments', authMiddleware, exploreController.addComment);
router.delete('/comments/:commentId', authMiddleware, exploreController.deleteComment);

module.exports = router;
