import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import '../styles/ExploreBlogsPage.css';

const ExploreBlogsPage = () => {
  const navigate = useNavigate();
  const socket = useSocket();
  const { user } = useAuth();
  
  // Tabs: 'blogs' or 'people'
  const [activeTab, setActiveTab] = useState('blogs');
  
  // Blogs State
  const [filter, setFilter] = useState('latest');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [tags, setTags] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(false);
  
  // People State
  const [peopleSearchQuery, setPeopleSearchQuery] = useState('');
  const [people, setPeople] = useState([]);
  const [followingIds, setFollowingIds] = useState([]);
  const [loadingPeople, setLoadingPeople] = useState(false);

  // Fetch Tags (Topics)
  useEffect(() => {
    const fetchTags = async () => {
      try {
        const res = await api.topics.getAll();
        if (res.topics) {
          setTags(res.topics.map(t => t.name));
        }
      } catch (error) {
        console.error('Failed to fetch tags:', error);
      }
    };
    fetchTags();
  }, []);

  // Fetch Blogs
  useEffect(() => {
    if (activeTab !== 'blogs') return;
    
    const fetchBlogs = async () => {
      setLoadingBlogs(true);
      try {
        const res = await api.explore.getAll(1, searchQuery, filter, selectedTag || '');
        if (res.blogs) {
          setBlogs(res.blogs);
        }
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
      } finally {
        setLoadingBlogs(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchBlogs();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [filter, searchQuery, selectedTag, activeTab]);

  // Fetch People (Search)
  useEffect(() => {
    if (activeTab !== 'people') return;

    const fetchPeople = async () => {
      setLoadingPeople(true);
      try {
        const [usersRes, followingRes] = await Promise.all([
          peopleSearchQuery ? api.users.search(peopleSearchQuery) : Promise.resolve({ users: [] }),
          user ? api.users.getFollowing(user.id || user._id) : Promise.resolve({ following: [] })
        ]);

        if (usersRes.users) {
          // Filter out self
          const myId = user?.id || user?._id;
          setPeople(usersRes.users.filter(u => u._id !== myId));
        }
        
        if (followingRes.following) {
          setFollowingIds(followingRes.following.map(u => u._id));
        }
      } catch (error) {
        console.error('Failed to fetch people:', error);
      } finally {
        setLoadingPeople(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchPeople();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [peopleSearchQuery, activeTab, user]);

  // Real-time updates for blogs
  useEffect(() => {
    if (!socket || activeTab !== 'blogs') return;

    const handleNewBlog = (newBlog) => {
      if (filter === 'latest' && !searchQuery && !selectedTag) {
        setBlogs(prev => [newBlog, ...prev]);
      }
    };

    socket.on('new_blog_created', handleNewBlog);

    return () => {
      socket.off('new_blog_created', handleNewBlog);
    };
  }, [socket, filter, searchQuery, selectedTag, activeTab]);

  const handleFollow = async (userId) => {
    try {
      if (followingIds.includes(userId)) {
        await api.users.unfollow(userId);
        setFollowingIds(prev => prev.filter(id => id !== userId));
      } else {
        await api.users.follow(userId);
        setFollowingIds(prev => [...prev, userId]);
      }
    } catch (error) {
      console.error('Failed to toggle follow:', error);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="explore-blogs">
      <h1>📚 Explore & Connect</h1>

      <div className="explore-tabs">
        <button 
          className={`tab-btn ${activeTab === 'blogs' ? 'active' : ''}`}
          onClick={() => setActiveTab('blogs')}
        >
          Blogs
        </button>
        <button 
          className={`tab-btn ${activeTab === 'people' ? 'active' : ''}`}
          onClick={() => setActiveTab('people')}
        >
          People
        </button>
      </div>

      {activeTab === 'blogs' ? (
        <>
          <div className="explore-controls">
            <div className="search-section">
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-section">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="filter-select"
              >
                <option value="latest">Latest</option>
                <option value="popular">Popular</option>
              </select>
            </div>

            <div className="tags-filter">
              <h3>Filter by Topic</h3>
              <div className="tags-list">
                <button
                  className={`tag-btn ${!selectedTag ? 'active' : ''}`}
                  onClick={() => setSelectedTag(null)}
                >
                  All
                </button>
                {tags.map(tag => (
                  <button
                    key={tag}
                    className={`tag-btn ${selectedTag === tag ? 'active' : ''}`}
                    onClick={() => setSelectedTag(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="blogs-list">
            {loadingBlogs ? (
                <div className="loading-spinner">Loading...</div>
            ) : blogs.length > 0 ? (
              blogs.map(blog => (
                <div key={blog._id} className="blog-item" onClick={() => navigate(`/blogverse/blog/${blog._id}`)}>
                  <h2>{blog.title}</h2>
                  <p className="blog-meta">by {blog.author?.name || 'Unknown'} • {formatDate(blog.createdAt)}</p>
                  <p className="blog-stats">👁️ {blog.views} views • ❤️ {blog.likes?.length || 0} likes</p>
                  <div className="blog-tags">
                    {blog.category && <span className="tag">{blog.category}</span>}
                    {blog.tags && blog.tags.map((tag, idx) => (
                      <span key={`${tag}-${idx}`} className="tag">{tag}</span>
                    ))}
                  </div>
                  <button className="btn-read">Read More →</button>
                </div>
              ))
            ) : (
              <p className="no-results">No blogs found matching your criteria.</p>
            )}
          </div>
        </>
      ) : (
        <div className="people-search">
           <div className="search-section">
              <input
                type="text"
                placeholder="Search people by name or email..."
                value={peopleSearchQuery}
                onChange={(e) => setPeopleSearchQuery(e.target.value)}
                className="search-input"
                autoFocus
              />
            </div>
            
            <div className="people-list">
              {loadingPeople ? (
                <div className="loading-spinner">Loading...</div>
              ) : people.length > 0 ? (
                people.map(person => (
                  <div key={person._id} className="person-card">
                    <div className="person-avatar">
                       {person.avatar ? <img src={person.avatar} alt={person.name} /> : '👤'}
                    </div>
                    <div className="person-info">
                      <h3>{person.name}</h3>
                      <p>{person.email}</p>
                      {person.bio && <p className="person-bio">{person.bio}</p>}
                    </div>
                    <button 
                      className={`btn-follow ${followingIds.includes(person._id) ? 'following' : ''}`}
                      onClick={() => handleFollow(person._id)}
                    >
                      {followingIds.includes(person._id) ? 'Following' : 'Follow'}
                    </button>
                  </div>
                ))
              ) : (
                <p className="no-results">
                  {peopleSearchQuery ? 'No users found.' : 'Start typing to search for users.'}
                </p>
              )}
            </div>
        </div>
      )}
    </div>
  );
};

export default ExploreBlogsPage;
