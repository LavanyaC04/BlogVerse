const express = require('express');
const savedBlogController = require('../controller/savedBlogController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, savedBlogController.getSavedBlogs);
router.post('/', authMiddleware, savedBlogController.saveBlog);
// DELETE /:id - id can be SavedBlog document _id (frontend unsave) or blogId
router.delete('/:id', authMiddleware, savedBlogController.removeSavedBlog);
router.get('/:blogId/check', authMiddleware, savedBlogController.isBlogSaved);

module.exports = router;
