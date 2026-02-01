const User = require('../model/User');

// Change password
exports.changePassword = async (req, res) => {
  try {
    const userId = req.userId;
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Verify current password
    const bcrypt = require('bcryptjs');
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }

    // Update password (will be hashed by pre-save hook)
    user.password = newPassword;
    await user.save();

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update email
exports.updateEmail = async (req, res) => {
  try {
    const userId = req.userId;
    const { email } = req.body;

    // Check if email already exists
    const existing = await User.findOne({ email });
    if (existing && existing._id.toString() !== userId) {
      return res.status(400).json({ error: 'Email already in use' });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { email },
      { new: true }
    ).select('-password');

    res.json({ 
      message: 'Email updated successfully',
      user 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update settings (merge with existing so we don't wipe unset fields)
exports.updateSettings = async (req, res) => {
  try {
    const userId = req.userId;
    const { theme, notifications, emailUpdates, newsletter } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (user.settings) {
      if (theme !== undefined) user.settings.theme = theme;
      if (notifications !== undefined) user.settings.notifications = notifications;
      if (emailUpdates !== undefined) user.settings.emailUpdates = emailUpdates;
      if (newsletter !== undefined) user.settings.newsletter = newsletter;
    } else {
      user.settings = {
        theme: theme ?? 'light',
        notifications: notifications ?? true,
        emailUpdates: emailUpdates ?? true,
        newsletter: newsletter ?? false,
      };
    }

    await user.save();

    res.json({
      message: 'Settings updated successfully',
      user: await User.findById(userId).select('-password'),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get settings
exports.getSettings = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select('email settings');

    res.json({ settings: user.settings || {} });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
