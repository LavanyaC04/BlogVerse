import React, { useState } from 'react';
import '../styles/SettingsPage.css';

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    email: 'john@example.com',
    firstName: 'John',
    lastName: 'Doe',
    theme: 'light',
    notifications: true,
    emailUpdates: true,
    newsletter: false,
  });

  const [passwordChangeSuccess, setPasswordChangeSuccess] = useState(false);
  const [settingsSaveSuccess, setSettingsSaveSuccess] = useState(false);

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (settings.newPassword !== settings.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    setPasswordChangeSuccess(true);
    setTimeout(() => setPasswordChangeSuccess(false), 3000);
    setSettings(prev => ({
      ...prev,
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }));
  };

  const handleSettingsSave = (e) => {
    e.preventDefault();
    setSettingsSaveSuccess(true);
    setTimeout(() => setSettingsSaveSuccess(false), 3000);
  };

  const handleThemeChange = (newTheme) => {
    setSettings(prev => ({ ...prev, theme: newTheme }));
  };

  return (
    <div className="settings-page">
      <h1>⚙️ Settings</h1>

      {/* Password Section */}
      <section className="settings-section">
        <h2>🔐 Change Password</h2>
        {passwordChangeSuccess && (
          <div className="success-message">✓ Password changed successfully!</div>
        )}
        <form onSubmit={handlePasswordChange}>
          <div className="form-group">
            <label>Current Password</label>
            <input
              type="password"
              value={settings.currentPassword}
              onChange={(e) => setSettings({ ...settings, currentPassword: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              value={settings.newPassword}
              onChange={(e) => setSettings({ ...settings, newPassword: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm New Password</label>
            <input
              type="password"
              value={settings.confirmPassword}
              onChange={(e) => setSettings({ ...settings, confirmPassword: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="btn-primary">
            Update Password
          </button>
        </form>
      </section>

      {/* Profile Settings Section */}
      <section className="settings-section">
        <h2>👤 Update Profile</h2>
        {settingsSaveSuccess && (
          <div className="success-message">✓ Profile updated successfully!</div>
        )}
        <form onSubmit={handleSettingsSave}>
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                value={settings.firstName}
                onChange={(e) => setSettings({ ...settings, firstName: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                value={settings.lastName}
                onChange={(e) => setSettings({ ...settings, lastName: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
            />
          </div>

          <button type="submit" className="btn-primary">
            Save Profile
          </button>
        </form>
      </section>

      {/* Theme Settings Section */}
      <section className="settings-section">
        <h2>🎨 Theme</h2>
        <div className="theme-options">
          <button
            className={`theme-btn ${settings.theme === 'light' ? 'active' : ''}`}
            onClick={() => handleThemeChange('light')}
          >
            ☀️ Light
          </button>
          <button
            className={`theme-btn ${settings.theme === 'dark' ? 'active' : ''}`}
            onClick={() => handleThemeChange('dark')}
          >
            🌙 Dark
          </button>
          <button
            className={`theme-btn ${settings.theme === 'auto' ? 'active' : ''}`}
            onClick={() => handleThemeChange('auto')}
          >
            ⚙️ Auto
          </button>
        </div>
      </section>

      {/* Notification Settings Section */}
      <section className="settings-section">
        <h2>🔔 Notification Preferences</h2>
        <div className="toggle-group">
          <label className="toggle-item">
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
            />
            <span>Enable notifications</span>
          </label>

          <label className="toggle-item">
            <input
              type="checkbox"
              checked={settings.emailUpdates}
              onChange={(e) => setSettings({ ...settings, emailUpdates: e.target.checked })}
            />
            <span>Email updates on new comments</span>
          </label>

          <label className="toggle-item">
            <input
              type="checkbox"
              checked={settings.newsletter}
              onChange={(e) => setSettings({ ...settings, newsletter: e.target.checked })}
            />
            <span>Subscribe to newsletter</span>
          </label>
        </div>
      </section>
    </div>
  );
};

export default SettingsPage;
