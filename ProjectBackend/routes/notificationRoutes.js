const express = require('express');
const notificationController = require('../controller/notificationController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, notificationController.getNotifications);
router.put('/:notificationId/read', authMiddleware, notificationController.markAsRead);
router.post('/:id/read', authMiddleware, notificationController.markAsReadById);
router.put('/mark-all-read', authMiddleware, notificationController.markAllAsRead);
router.post('/read-all', authMiddleware, notificationController.markAllAsRead);
router.delete('/:notificationId', authMiddleware, notificationController.deleteNotification);

module.exports = router;
