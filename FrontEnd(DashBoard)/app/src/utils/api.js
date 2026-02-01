// API Configuration and Utility Functions
// Vite uses import.meta.env; CRA uses process.env
const API_BASE_URL = import.meta.env?.VITE_APP_API_URL || process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = {
  // Helper function to make requests
  request: async (endpoint, options = {}) => {
    const token = localStorage.getItem('token');
    
    const headers = { ...options.headers };

    if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'API request failed');
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  // Auth API
  auth: {
    register: (data) => 
      api.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    login: (data) =>
      api.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    getProfile: () => api.request('/auth/profile'),
  },

  // Blog API
  blogs: {
    getAll: (page = 1, limit = 10) =>
      api.request(`/blogs?page=${page}&limit=${limit}`),

    getById: (id) => api.request(`/blogs/${id}`),

    create: (data) =>
      api.request('/blogs', {
        method: 'POST',
        body: data instanceof FormData ? data : JSON.stringify(data),
      }),

    update: (id, data) =>
      api.request(`/blogs/${id}`, {
        method: 'PUT',
        body: data instanceof FormData ? data : JSON.stringify(data),
      }),

    delete: (id) =>
      api.request(`/blogs/${id}`, {
        method: 'DELETE',
      }),

    like: (id) =>
      api.request(`/blogs/${id}/like`, {
        method: 'POST',
      }),

    addComment: (id, comment) =>
      api.request(`/blogs/${id}/comment`, {
        method: 'POST',
        body: JSON.stringify({ comment }),
      }),

    search: (query) =>
      api.request(`/blogs/search?query=${query}`),

    getByCategory: (category, page = 1) =>
      api.request(`/blogs/category/${category}?page=${page}`),
  },

  // Profile API
  profile: {
    get: () => api.request('/profile'),

    getStats: () => api.request('/profile/stats'),

    update: (data) =>
      api.request('/profile', {
        method: 'PUT',
        body: data instanceof FormData ? data : JSON.stringify(data),
      }),

    getBlogs: (userId) =>
      api.request(`/profile/${userId}/blogs`),
  },

  // My Blogs API
  myBlogs: {
    getAll: (status = 'all') =>
      api.request(`/my-blogs?status=${status}`),

    getPublished: () =>
      api.request('/my-blogs/published'),

    getDrafts: () =>
      api.request('/my-blogs/drafts'),
  },

  // Explore API
  explore: {
    getAll: (page = 1, search = '', sort = 'latest', category = '') => {
      let query = `?page=${page}`;
      if (search) query += `&search=${encodeURIComponent(search)}`;
      if (sort === 'popular') query += `&sort=-views`; // map 'popular' to backend sort
      else if (sort === 'latest') query += `&sort=-createdAt`;
      
      if (category) query += `&category=${encodeURIComponent(category)}`;
      
      return api.request(`/explore${query}`);
    },

    getByTag: (tag, page = 1) =>
      api.request(`/explore/tag/${tag}?page=${page}`),

    getTrending: () =>
      api.request('/explore/trending'),
  },

  // Home API
  home: {
    getStats: () => api.request('/home/stats'),

    getTrending: () => api.request('/home/trending'),

    getRecent: () => api.request('/home/recent'),

    getFollowingFeed: () => api.request('/home/following'),

    getActivity: () => api.request('/home/activity'),
  },

  // Notifications API
  notifications: {
    getAll: () => api.request('/notifications'),

    markAsRead: (id) =>
      api.request(`/notifications/${id}/read`, {
        method: 'POST',
      }),

    markAllAsRead: () =>
      api.request('/notifications/read-all', {
        method: 'POST',
      }),
  },

  // Saved Blogs API
  savedBlogs: {
    getAll: (page = 1) =>
      api.request(`/saved-blogs?page=${page}`),

    save: (blogId) =>
      api.request('/saved-blogs', {
        method: 'POST',
        body: JSON.stringify({ blogId }),
      }),

    unsave: (id) =>
      api.request(`/saved-blogs/${id}`, {
        method: 'DELETE',
      }),
  },

  // Topics API
  topics: {
    getAll: () => api.request('/topics'),

    getFollowed: () => api.request('/topics/followed'),

    getById: (id) => api.request(`/topics/${id}`),

    follow: (id) =>
      api.request(`/topics/${id}/follow`, {
        method: 'POST',
      }),

    unfollow: (id) =>
      api.request(`/topics/${id}/unfollow`, {
        method: 'POST',
      }),
  },

  // Users API
  users: {
    get: (id) => api.request(`/users/${id}`),

    search: (query) => api.request(`/users/search?query=${encodeURIComponent(query)}`),

    getFollowers: (userId) =>
      api.request(`/users/${userId}/followers`),

    getFollowing: (userId) =>
      api.request(`/users/${userId}/following`),

    follow: (id) =>
      api.request(`/users/${id}/follow`, {
        method: 'POST',
      }),

    unfollow: (id) =>
      api.request(`/users/${id}/unfollow`, {
        method: 'POST',
      }),
  },
};

export default api;
