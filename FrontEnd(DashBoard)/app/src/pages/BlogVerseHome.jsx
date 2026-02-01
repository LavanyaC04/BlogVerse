import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useSocket } from '../context/SocketContext';
import '../styles/BlogVerseHome.css';

const BlogVerseHome = () => {
  const navigate = useNavigate();
  const socket = useSocket();
  const [loading, setLoading] = useState(true);
  
  const [stats, setStats] = useState([
    { label: 'Blogs Published', value: 0, icon: '📝' },
    { label: 'Total Views', value: 0, icon: '👁️' },
    { label: 'Likes & Comments', value: 0, icon: '❤️' }
  ]);

  const [recentActivity, setRecentActivity] = useState([]);
  const [trendingBlogs, setTrendingBlogs] = useState([]);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [followingBlogs, setFollowingBlogs] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, activityRes, trendingRes, recentRes, followingRes] = await Promise.all([
          api.home.getStats(),
          api.home.getActivity(),
          api.home.getTrending(),
          api.home.getRecent(),
          api.home.getFollowingFeed().catch(() => ({ blogs: [] })) // Handle if not authenticated or error
        ]);

        const s = statsRes.stats || {};
        setStats([
          { label: 'Blogs Published', value: s.blogsPublished || 0, icon: '📝' },
          { label: 'Total Views', value: s.totalViews || 0, icon: '👁️' },
          { label: 'Likes & Comments', value: s.likesAndComments || 0, icon: '❤️' }
        ]);

        setRecentActivity(activityRes.recentActivity || []);
        setTrendingBlogs(trendingRes.trendingBlogs || []);
        setRecentBlogs(recentRes.recentBlogs || []);
        setFollowingBlogs(followingRes.blogs || []);
      } catch (error) {
        console.error('Failed to fetch home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Real-time updates
  useEffect(() => {
    if (!socket) return;

    socket.on('new_blog_created', (newBlog) => {
      // Add new blog to recent list
      setRecentBlogs(prev => [newBlog, ...prev].slice(0, 10));
      
      // We don't know if the author is followed without checking, 
      // but we can rely on a refresh or just add it if we want to be aggressive.
      // For now, keep it simple.
    });

    return () => {
      socket.off('new_blog_created');
    };
  }, [socket]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="blogverse-home">
      <h1>Welcome to BlogVerse 🌌</h1>
      
      {/* Stats Section */}
      <section className="stats-section">
        <h2>Your Stats</h2>
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Activity Section */}
      <section className="activity-section">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          {recentActivity.length > 0 ? (
            recentActivity.map((activity, idx) => (
              <div key={idx} className="activity-item">
                <div className="activity-type">{activity.type}</div>
                <div className="activity-content">
                  <strong>{activity.blog}</strong>
                  <span className="activity-date">{formatDate(activity.date)}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="no-activity">No recent activity yet.</p>
          )}
        </div>
      </section>

      {/* Trending Blogs Section */}
      <section className="trending-section">
        <h2>Trending Blogs in BlogVerse</h2>
        <div className="trending-grid">
          {trendingBlogs.length > 0 ? (
            trendingBlogs.map((blog, idx) => (
              <div key={idx} className="trending-card" onClick={() => navigate(`/blogverse/blog/${blog._id}`)}>
                <h3>{blog.title}</h3>
                <p className="blog-author">by {blog.author?.name || 'Unknown'}</p>
                <p className="blog-views">👁️ {blog.views} views</p>
              </div>
            ))
          ) : (
            <p>No trending blogs yet.</p>
          )}
        </div>
      </section>

      {/* Following Feed Section - Only show if there are blogs */}
      {followingBlogs.length > 0 && (
        <section className="following-section">
          <h2>👥 From People You Follow</h2>
          <div className="blogs-list">
            {followingBlogs.map((blog) => (
              <div key={blog._id} className="blog-card" onClick={() => navigate(`/blogverse/blog/${blog._id}`)}>
                <div className="blog-header">
                  <h3>{blog.title}</h3>
                  <span className="blog-date">{formatDate(blog.createdAt)}</span>
                </div>
                <div className="blog-author-row">
                   {blog.author?.avatar && <img src={blog.author.avatar} alt="avatar" className="author-avatar-small" />}
                   <p className="blog-author">By {blog.author?.name || 'Unknown'}</p>
                </div>
                <p className="blog-excerpt">{blog.excerpt || (blog.content ? blog.content.substring(0, 100) + '...' : '')}</p>
                <div className="blog-footer">
                  <div className="blog-stats">
                    <span className="stat">👁️ {blog.views || 0}</span>
                    <span className="stat">❤️ {blog.likes?.length || 0}</span>
                  </div>
                  <div className="blog-tags">
                    {blog.tags && blog.tags.map((tag, idx) => (
                      <span key={idx} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recent Blogs Section */}
      <section className="recent-blogs-section">
        <h2>Recent Blogs</h2>
        <div className="blogs-list">
          {recentBlogs.length > 0 ? (
            recentBlogs.map((blog) => (
              <div key={blog._id} className="blog-card" onClick={() => navigate(`/blogverse/blog/${blog._id}`)}>
                <div className="blog-header">
                  <h3>{blog.title}</h3>
                  <span className="blog-date">{formatDate(blog.createdAt)}</span>
                </div>
                <p className="blog-author">By {blog.author?.name || 'Unknown'}</p>
                <p className="blog-excerpt">{blog.excerpt || (blog.content ? blog.content.substring(0, 100) + '...' : '')}</p>
                <div className="blog-footer">
                  <div className="blog-stats">
                    <span className="stat">👁️ {blog.views || 0}</span>
                    <span className="stat">❤️ {blog.likes?.length || 0}</span>
                  </div>
                  <div className="blog-tags">
                    {blog.tags && blog.tags.map((tag, idx) => (
                      <span key={idx} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No blogs published yet.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogVerseHome;
