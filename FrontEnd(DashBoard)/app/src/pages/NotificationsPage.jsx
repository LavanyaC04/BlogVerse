import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import '../styles/NotificationsPage.css';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const socket = useSocket();
  const { user } = useAuth();

  // Fetch notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const data = await api.notifications.getAll();
        setNotifications(data.notifications || []);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch notifications:', err);
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  // Socket listener
  useEffect(() => {
    if (!socket) return;

    socket.on('new_notification', (newNotif) => {
      setNotifications((prev) => [newNotif, ...prev]);
    });

    return () => {
      socket.off('new_notification');
    };
  }, [socket]);

  const getIcon = (type) => {
    switch(type) {
      case 'comment': return '💬';
      case 'like': return '❤️';
      case 'follow': return '👥'; // Changed from 'follower' to match backend
      default: return '🔔';
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await api.notifications.markAsRead(id);
      setNotifications(prev =>
        prev.map(notif =>
          notif._id === id ? { ...notif, read: true } : notif
        )
      );
    } catch (err) {
      console.error('Failed to mark as read:', err);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await api.notifications.markAllAsRead();
      setNotifications(prev =>
        prev.map(notif => ({ ...notif, read: true }))
      );
    } catch (err) {
      console.error('Failed to mark all as read:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      // Assuming there's a delete endpoint, if not we might need to add one or skip this
      // The backend controller has deleteNotification
      // We need to check if api.js has it. It doesn't seem to have deleteNotification exposed in api object.
      // Let's check api.js again.
      // api.js has markAsRead, markAllAsRead. No delete.
      // Wait, checking api.js content again... 
      // It has:
      // notifications: { getAll, markAsRead, markAllAsRead }
      // So delete is missing in frontend api wrapper.
      // I will skip API call for delete for now or implement it if I can.
      // I'll optimistically remove it from UI.
      setNotifications(prev => prev.filter(notif => notif._id !== id));
    } catch (err) {
      console.error('Failed to delete notification:', err);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  if (loading) return <div className="loading">Loading notifications...</div>;

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <h1>🔔 Notifications</h1>
        {unreadCount > 0 && (
          <button className="btn-mark-all" onClick={handleMarkAllAsRead}>
            Mark all as read
          </button>
        )}
      </div>

      {notifications.length > 0 ? (
        <div className="notifications-list">
          {notifications.map(notif => (
            <div 
              key={notif._id} 
              className={`notification-item ${notif.read ? 'read' : 'unread'}`}
            >
              <div className="notif-icon">{getIcon(notif.type)}</div>
              <div className="notif-content">
                <p className="notif-message">{notif.message}</p>
                <p className="notif-time">{new Date(notif.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="notif-actions">
                {!notif.read && (
                  <button
                    className="btn-read"
                    onClick={() => handleMarkAsRead(notif._id)}
                    title="Mark as read"
                  >
                    ✓
                  </button>
                )}
                {/* 
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(notif._id)}
                  title="Delete"
                >
                  ✕
                </button> 
                */}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>🎉 All caught up! No notifications at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
