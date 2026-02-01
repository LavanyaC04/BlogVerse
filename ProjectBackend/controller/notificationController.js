const Notification = require('../model/Notification');

// Get all notifications for user
exports.getNotifications = async (req, res) => {
  try {
    const userId = req.userId;
    
    const notifications = await Notification.find({ userId })
      .populate('relatedUserId', 'name avatar')
      .populate('relatedBlogId', 'title')
      .sort({ createdAt: -1 });

    res.json({ notifications });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mark notification as read (PUT /:notificationId/read)
exports.markAsRead = async (req, res) => {
  try {
    const id = req.params.notificationId || req.params.id;
    const notification = await Notification.findOneAndUpdate(
      { _id: id, userId: req.userId },
      { read: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }

    res.json({ message: 'Notification marked as read', notification });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mark notification as read by id (POST /:id/read - frontend compatibility)
exports.markAsReadById = async (req, res) => {
  try {
    const id = req.params.id;
    const notification = await Notification.findOneAndUpdate(
      { _id: id, userId: req.userId },
      { read: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }

    res.json({ message: 'Notification marked as read', notification });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mark all notifications as read
exports.markAllAsRead = async (req, res) => {
  try {
    const userId = req.userId;
    
    await Notification.updateMany(
      { userId },
      { read: true }
    );

    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete notification
exports.deleteNotification = async (req, res) => {
  try {
    const { notificationId } = req.params;
    
    const notification = await Notification.findByIdAndDelete(notificationId);

    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }

    res.json({ message: 'Notification deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create notification (used internally)
exports.createNotification = async (userId, type, message, relatedBlogId = null, relatedUserId = null) => {
  try {
    const notification = new Notification({
      userId,
      type,
      message,
      relatedBlogId,
      relatedUserId
    });
    
    await notification.save();
    
    // Emit real-time notification
    try {
      getIo().to(`user_${userId}`).emit('new_notification', notification);
    } catch (err) {
      console.error('Socket emission failed:', err.message);
    }

    return notification;
  } catch (error) {
    console.error('Error creating notification:', error);
  }
};
