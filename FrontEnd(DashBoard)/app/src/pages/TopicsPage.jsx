import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import '../styles/TopicsPage.css';

const TopicsPage = () => {
  const [topics, setTopics] = useState([]);
  const [followedTopicIds, setFollowedTopicIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allTopicsRes, followedRes] = await Promise.all([
          api.topics.getAll(),
          api.topics.getFollowed()
        ]);
        
        if (allTopicsRes.topics) {
          setTopics(allTopicsRes.topics);
        }
        
        if (followedRes.topics) {
          setFollowedTopicIds(followedRes.topics.map(t => t._id));
        }
      } catch (error) {
        console.error('Failed to fetch topics:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  const toggleFollow = async (topicId) => {
    try {
      const isFollowing = followedTopicIds.includes(topicId);
      if (isFollowing) {
        await api.topics.unfollow(topicId);
        setFollowedTopicIds(prev => prev.filter(id => id !== topicId));
      } else {
        await api.topics.follow(topicId);
        setFollowedTopicIds(prev => [...prev, topicId]);
      }
    } catch (error) {
      console.error('Failed to toggle follow:', error);
    }
  };

  return (
    <div className="topics-page">
      <h1>🏷️ Topics (Tags)</h1>
      
      <p className="page-description">
        Explore content categories and follow topics that interest you
      </p>

      {loading ? (
          <div className="loading-spinner">Loading...</div>
      ) : (
        <>
          <div className="topics-grid">
            {topics.map(topic => (
              <div key={topic._id} className="topic-card">
                <div className="topic-icon">{topic.icon || '🏷️'}</div>
                <h2>{topic.name}</h2>
                <p className="blog-count">📚 {topic.blogCount || 0} blogs</p>
                <button
                  className={`btn-follow ${followedTopicIds.includes(topic._id) ? 'following' : ''}`}
                  onClick={() => toggleFollow(topic._id)}
                >
                  {followedTopicIds.includes(topic._id) ? '✓ Following' : '+ Follow'}
                </button>
              </div>
            ))}
          </div>

          {followedTopicIds.length > 0 && (
            <section className="following-section">
              <h2>Your Following Topics ({followedTopicIds.length})</h2>
              <div className="following-list">
                {topics
                  .filter(t => followedTopicIds.includes(t._id))
                  .map(topic => (
                    <div key={topic._id} className="following-item">
                      <span className="topic-name">{topic.icon || '🏷️'} {topic.name}</span>
                      <button
                        className="btn-unfollow"
                        onClick={() => toggleFollow(topic._id)}
                      >
                        Unfollow
                      </button>
                    </div>
                  ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default TopicsPage;
