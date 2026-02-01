import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import '../styles/ProfilePage.css';

const defaultProfile = {
  name: '',
  bio: '',
  skills: [],
  location: '',
  email: '',
};

const ProfilePage = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState(defaultProfile);
  const [editData, setEditData] = useState(defaultProfile);
  const [blogs, setBlogs] = useState({ published: [], drafts: [] });
  const [blogsActiveTab, setBlogsActiveTab] = useState('published');
  const [stats, setStats] = useState([
    { label: 'Blogs Written', value: 0, icon: '📝' },
    { label: 'Followers', value: 0, icon: '👥' },
    { label: 'Total Likes', value: 0, icon: '❤️' },
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfileAndBlogs = async () => {
      setLoading(true);
      setError('');
      try {
        const [profileRes, pubRes, draftsRes, statsRes] = await Promise.all([
          api.profile.get(),
          api.myBlogs.getPublished(),
          api.myBlogs.getDrafts(),
          api.profile.getStats().catch(() => ({ stats: {} })),
        ]);
        const p = profileRes.profile || profileRes;
        if (p) {
          const prof = {
            name: p.name || '',
            bio: p.bio || '',
            skills: Array.isArray(p.skills) ? p.skills : [],
            location: p.location || '',
            email: p.email || '',
          };
          setProfile(prof);
          setEditData(prof);
        }
        setBlogs({
          published: pubRes.published || [],
          drafts: draftsRes.drafts || [],
        });
        const s = statsRes.stats || {};
        setStats([
          { label: 'Blogs Written', value: s.blogsWritten ?? 0, icon: '📝' },
          { label: 'Followers', value: s.followers ?? 0, icon: '👥' },
          { label: 'Total Likes', value: s.totalLikes ?? 0, icon: '❤️' },
        ]);
      } catch (err) {
        setError(err.message || 'Failed to load profile. Make sure you are logged in.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfileAndBlogs();
  }, []);

  const handleSave = async () => {
    try {
      const updated = await api.profile.update({
        name: editData.name,
        bio: editData.bio,
        location: editData.location,
        skills: editData.skills,
      });
      const p = updated.profile || updated;
      const newProfile = p
        ? {
            name: p.name || editData.name,
            bio: p.bio ?? editData.bio,
            skills: Array.isArray(p.skills) ? p.skills : editData.skills,
            location: p.location ?? editData.location,
            email: p.email ?? editData.email,
          }
        : { ...editData };
      setProfile(newProfile);
      setEditData(newProfile);
      setIsEditing(false);
    } catch (err) {
      alert(err.message || 'Failed to update profile');
    }
  };

  const handleDeleteBlog = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;
    try {
      await api.blogs.delete(id);
      const [pubRes, draftsRes] = await Promise.all([
        api.myBlogs.getPublished(),
        api.myBlogs.getDrafts(),
      ]);
      setBlogs({ published: pubRes.published || [], drafts: draftsRes.drafts || [] });
    } catch (err) {
      alert(err.message || 'Failed to delete blog');
    }
  };

  const currentBlogs = blogsActiveTab === 'published' ? blogs.published : blogs.drafts;

  const handleViewBlog = (blog) => {
    navigate(`/blogverse/blog/${blog._id}`, { state: { blog } });
  };

  const handleEditBlog = (blog) => {
    navigate('/blogverse/create', { state: { editBlog: blog } });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now - d) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`;
    return d.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="profile-page">
        <h1>👤 My Profile</h1>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <h1>👤 My Profile</h1>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {/* Tab Navigation */}
      <div className="profile-tabs">
        <button
          className={`profile-tab ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Profile Info
        </button>
        <button
          className={`profile-tab ${activeTab === 'blogs' ? 'active' : ''}`}
          onClick={() => setActiveTab('blogs')}
        >
          My Blogs
        </button>
      </div>

      {/* Profile Tab Content */}
      {activeTab === 'profile' && !isEditing ? (
        <div className="profile-view">
          <div className="profile-header">
            <div className="profile-avatar">👤</div>
            <div className="profile-info">
              <h2>{profile.name}</h2>
              <p className="bio">{profile.bio}</p>
              <p className="location">📍 {profile.location}</p>
            </div>
            <button 
              className="btn-edit" 
              onClick={() => {
                setEditData(profile);
                setIsEditing(true);
              }}
            >
              Edit Profile
            </button>
          </div>

          <div className="stats-section">
            <h3>Statistics</h3>
            <div className="stats-grid">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-section">
            <h3>Skills & Expertise</h3>
            <div className="skills-list">
              {(profile.skills || []).map((skill, idx) => (
                <span key={idx} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="profile-edit">
          {activeTab === 'profile' && (
          <form>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                value={editData.bio}
                onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                rows="4"
              ></textarea>
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={editData.location}
                onChange={(e) => setEditData({ ...editData, location: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={editData.email}
                onChange={(e) => setEditData({ ...editData, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Skills (comma-separated)</label>
              <input
                type="text"
                value={(editData.skills || []).join(', ')}
                onChange={(e) => setEditData({
                  ...editData,
                  skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                })}
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
              <button type="button" className="btn-save" onClick={handleSave}>
                Save Changes
              </button>
            </div>
          </form>
          )}
        </div>
      )}

      {/* Blogs Tab Content */}
      {activeTab === 'blogs' && (
        <div className="blogs-section">
          <div className="blogs-header">
            <h2>🗂️ My Blogs</h2>
          </div>

          <div className="tabs">
            <button
              className={`tab ${blogsActiveTab === 'published' ? 'active' : ''}`}
              onClick={() => setBlogsActiveTab('published')}
            >
              📝 Published ({blogs.published.length})
            </button>
            <button
              className={`tab ${blogsActiveTab === 'drafts' ? 'active' : ''}`}
              onClick={() => setBlogsActiveTab('drafts')}
            >
              📋 Drafts ({blogs.drafts.length})
            </button>
          </div>

          <div className="blogs-table">
            {currentBlogs.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Date</th>
                    <th>Views</th>
                    <th>Likes</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentBlogs.map((blog) => (
                    <tr key={blog._id}>
                      <td className="blog-title" onClick={() => handleViewBlog(blog)}>
                        {blog.title}
                      </td>
                      <td>{formatDate(blog.createdAt)}</td>
                      <td>{blog.views ?? 0}</td>
                      <td>{Array.isArray(blog.likes) ? blog.likes.length : (blog.likes ?? 0)}</td>
                      <td className="actions">
                        <button
                          className="btn-edit"
                          onClick={() => handleEditBlog(blog)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDeleteBlog(blog._id)}
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">
                <p>No {blogsActiveTab} blogs yet.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
