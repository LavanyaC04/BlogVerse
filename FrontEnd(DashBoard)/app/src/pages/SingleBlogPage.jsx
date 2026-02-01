import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import '../styles/SingleBlogPage.css';

const SingleBlogPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const socket = useSocket();
  const { user } = useAuth();
  
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isFollowing, setIsFollowing] = useState(false);

  // Fetch blog data
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const data = await api.blogs.getById(id);
        setBlog(data);
        setComments(data.comments || []);
        setLikesCount(data.likes?.length || 0);
        if (user && data.likes?.includes(user.id || user._id)) {
          setIsLiked(true);
        }
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id, user]);

  // Check follow status for author
  useEffect(() => {
    const checkFollowing = async () => {
      try {
        const myId = user?.id || user?._id;
        const authorId = blog?.author?._id || blog?.author;
        if (!myId || !authorId) return;
        const res = await api.users.getFollowing(myId);
        const followingIds = (res.following || []).map(u => u._id);
        setIsFollowing(followingIds.includes(authorId));
      } catch (_) {}
    };
    checkFollowing();
  }, [user, blog]);

  // Socket.io integration
  useEffect(() => {
    if (!socket || !id) return;

    socket.emit('join_blog_room', id);

    socket.on('blog_likes_updated', (data) => {
      if (data.blogId === id) {
        setLikesCount(data.likes);
        // If the update is from the current user, toggle local state
        // (Though usually we optimistically update UI, this ensures sync)
        if (user && data.userId === (user.id || user._id)) {
            setIsLiked(data.action === 'liked');
        }
      }
    });

    socket.on('new_comment_added', (data) => {
      if (data.blogId === id) {
        setComments((prev) => [...prev, data.comment]);
      }
    });

    return () => {
      socket.emit('leave_blog_room', id);
      socket.off('blog_likes_updated');
      socket.off('new_comment_added');
    };
  }, [socket, id, user]);

  const handleAddComment = async () => {
    if (!comment.trim()) return;
    if (!user) {
      alert('Please log in to comment');
      navigate('/login');
      return;
    }
    
    try {
      const res = await api.blogs.addComment(id, comment);
      setComment('');
      if (res?.comments) {
        setComments(res.comments);
      } else {
        setComments((prev) => [
          ...prev,
          {
            _id: Math.random().toString(36).slice(2),
            user: { name: user?.name || 'You' },
            comment,
            createdAt: new Date().toISOString(),
          },
        ]);
      }
    } catch (err) {
      console.error('Failed to add comment:', err);
      alert('Failed to add comment');
    }
  };

  const handleLike = async () => {
    try {
      // Optimistic update
      setIsLiked(!isLiked);
      setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
      
      await api.blogs.like(id);
      // Socket will confirm the update
    } catch (err) {
      // Revert if failed
      setIsLiked(!isLiked);
      setLikesCount(prev => isLiked ? prev + 1 : prev - 1);
      console.error('Failed to like blog:', err);
    }
  };

  const handleSave = async () => {
    try {
      await api.savedBlogs.save(id);
      navigate('/blogverse/saved');
    } catch (err) {
      console.error('Failed to save blog:', err);
      alert(err.message || 'Failed to save blog');
    }
  };

  const handleFollow = async () => {
    if (!user) {
      alert('Please log in to follow users');
      navigate('/login');
      return;
    }
    try {
      const authorId = blog?.author?._id || blog?.author;
      if (!authorId) return;
      if (isFollowing) {
        await api.users.unfollow(authorId);
        setIsFollowing(false);
      } else {
        await api.users.follow(authorId);
        setIsFollowing(true);
      }
    } catch (err) {
      console.error('Failed to toggle follow:', err);
      alert(err.message || 'Failed to update follow status');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!blog) return <div className="not-found">Blog not found</div>;

  return (
    <div className="single-blog">
      <button className="btn-back" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <article className="blog-article">
        <h1>{blog.title}</h1>
        
        <div className="blog-meta">
          <span className="read-time">📖 {blog.readTime || '5 min read'}</span>
          <span className="publish-date">{new Date(blog.createdAt).toLocaleDateString()}</span>
        </div>

        {blog.image && <img src={blog.image} alt={blog.title} className="blog-image" />}

        <div className="blog-content">
          {blog.content}
        </div>

        <div className="blog-tags">
          {blog.tags && blog.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        <div className="blog-actions">
          <button 
            className={`action-btn like-btn ${isLiked ? 'active' : ''}`}
            onClick={handleLike}
          >
            ❤️ {isLiked ? 'Liked' : 'Like'} ({likesCount})
          </button>
          <button 
            className="action-btn save-btn"
            onClick={handleSave}
          >
            🔖 Save
          </button>
          <button className="action-btn share-btn">
            📤 Share
          </button>
        </div>
      </article>

      {/* Author Profile */}
      <aside className="author-profile">
        <div className="author-header">
          <h3>About Author</h3>
        </div>
        <div className="author-card">
          <p className="author-name">👤 {blog.author?.name || 'Unknown'}</p>
          <p className="author-bio">{blog.author?.bio || 'No bio available'}</p>
          {user && (blog.author?._id || blog.author) !== (user.id || user._id) && (
              <button 
                className={`btn-follow ${isFollowing ? 'following' : ''}`}
                onClick={handleFollow}
              >
                {isFollowing ? 'Unfollow' : 'Follow'}
              </button>
          )}
        </div>
      </aside>

      {/* Comments Section */}
      <section className="comments-section">
        <h2>💬 Comments ({comments.length})</h2>
        
        <div className="comment-input-area">
          <textarea
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>
          <button onClick={handleAddComment} className="btn-comment">
            Post Comment
          </button>
        </div>

        <div className="comments-list">
          {comments.map((c, index) => (
            <div key={c._id || index} className="comment">
              <p className="comment-author">{c.user?.name || 'User'}</p>
              <p className="comment-text">{c.comment}</p>
              <p className="comment-date">{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'Just now'}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SingleBlogPage;
