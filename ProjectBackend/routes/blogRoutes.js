const express = require('express');
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  likeBlog,
  addComment,
  searchBlogs,
  getBlogsByCategory,
} = require('../controller/blogController');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post('/', authMiddleware, upload.single('image'), createBlog);
router.get('/', getAllBlogs);
router.get('/search', searchBlogs);
router.get('/category/:category', getBlogsByCategory);
router.get('/:id', getBlogById);
router.put('/:id', authMiddleware, upload.single('image'), updateBlog);
router.delete('/:id', authMiddleware, deleteBlog);
router.post('/:id/like', authMiddleware, likeBlog);
router.post('/:id/comment', authMiddleware, addComment);

module.exports = router;
