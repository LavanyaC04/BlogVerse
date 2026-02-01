const express = require('express');
const myBlogsController = require('../controller/myBlogsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, myBlogsController.getMyBlogs);
router.get('/drafts', authMiddleware, myBlogsController.getDrafts);
router.get('/published', authMiddleware, myBlogsController.getPublished);
router.get('/stats', authMiddleware, myBlogsController.getMyBlogStats);

module.exports = router;
