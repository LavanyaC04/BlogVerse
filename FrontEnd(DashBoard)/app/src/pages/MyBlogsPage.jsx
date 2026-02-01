import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import '../styles/MyBlogsPage.css';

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

const MyBlogsPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('published');
  const [blogs, setBlogs] = useState({ published: [], drafts: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBlogs = async () => {
    setLoading(true);
    setError('');
    try {
      const [pubRes, draftsRes] = await Promise.all([
        api.myBlogs.getPublished(),
        api.myBlogs.getDrafts(),
      ]);
      setBlogs({
        published: pubRes.published || [],
        drafts: draftsRes.drafts || [],
      });
    } catch (err) {
      setError(err.message || 'Failed to load your blogs. Make sure you are logged in.');
      setBlogs({ published: [], drafts: [] });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const currentBlogs = activeTab === 'published' ? blogs.published : blogs.drafts;

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;
    try {
      await api.blogs.delete(id);
      fetchBlogs();
    } catch (err) {
      alert(err.message || 'Failed to delete blog');
    }
  };

  const handleEdit = (blog) => {
    navigate('/blogverse/create', { state: { editBlog: blog } });
  };

  return (
    <div className="my-blogs">
      <h1>🗂️ My Blogs</h1>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {loading ? (
        <p>Loading your blogs...</p>
      ) : (
        <>
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'published' ? 'active' : ''}`}
          onClick={() => setActiveTab('published')}
        >
          📝 Published ({blogs.published.length})
        </button>
        <button
          className={`tab ${activeTab === 'drafts' ? 'active' : ''}`}
          onClick={() => setActiveTab('drafts')}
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
                  <td className="blog-title">{blog.title}</td>
                  <td>{formatDate(blog.createdAt)}</td>
                  <td>{blog.views ?? 0}</td>
                  <td>{Array.isArray(blog.likes) ? blog.likes.length : (blog.likes ?? 0)}</td>
                  <td className="actions">
                    <button className="btn-edit" onClick={() => handleEdit(blog)}>
                      ✏️ Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(blog._id)}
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
            <p>No {activeTab} blogs yet.</p>
          </div>
        )}
      </div>
        </>
      )}
    </div>
  );
};

export default MyBlogsPage;
