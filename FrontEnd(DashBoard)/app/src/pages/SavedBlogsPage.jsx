import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import '../styles/SavedBlogsPage.css';

const SavedBlogsPage = () => {
  const navigate = useNavigate();
  const [savedBlogs, setSavedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedBlogs = async () => {
      try {
        const res = await api.savedBlogs.getAll();
        if (res.savedBlogs) {
          setSavedBlogs(res.savedBlogs);
        }
      } catch (error) {
        console.error('Failed to fetch saved blogs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedBlogs();
  }, []);

  const handleRemove = async (e, blogId) => {
    e.stopPropagation(); // Prevent navigation
    try {
      await api.savedBlogs.unsave(blogId);
      setSavedBlogs(prev => prev.filter(blog => blog._id !== blogId));
    } catch (error) {
      console.error('Failed to remove saved blog:', error);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const calculateReadTime = (content) => {
    const wordsPerMinute = 200;
    const words = content ? content.split(/\s+/).length : 0;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min`;
  };

  return (
    <div className="saved-blogs">
      <h1>❤️ Saved Blogs</h1>

      <p className="page-description">
        Your saved blogs for reading later ({savedBlogs.length})
      </p>

      {loading ? (
        <div className="loading-spinner">Loading...</div>
      ) : savedBlogs.length > 0 ? (
        <div className="saved-list">
          {savedBlogs.map(blog => (
            <div key={blog._id} className="saved-item" onClick={() => navigate(`/blogverse/blog/${blog._id}`)}>
              <div className="saved-content">
                <h2>{blog.title}</h2>
                <p className="blog-meta">
                  by {blog.author?.name || 'Unknown'} • {calculateReadTime(blog.content)} read
                </p>
                <p className="save-date">Published {formatDate(blog.createdAt)}</p>
              </div>
              <div className="saved-actions">
                <button className="btn-read" onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/blogverse/blog/${blog._id}`);
                }}>📖 Read</button>
                <button 
                  className="btn-remove"
                  onClick={(e) => handleRemove(e, blog._id)}
                >
                  ✕ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>📚 No saved blogs yet. Start saving blogs for later reading!</p>
        </div>
      )}
    </div>
  );
};

export default SavedBlogsPage;
