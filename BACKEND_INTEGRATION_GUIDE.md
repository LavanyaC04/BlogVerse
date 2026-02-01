# Backend Integration Guide - BlogVerse

## Quick Start Setup

### 1. Backend Setup

**Prerequisites:**
- Node.js installed
- MongoDB running locally on `mongodb://localhost:27017`

**Steps:**

```bash
cd ProjectBackend

# Install dependencies
npm install

# Create .env file with:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogverse
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development

# Start the backend
npm run dev  # uses nodemon for auto-reload
# or
npm start
```

### 2. Frontend Setup

**Update .env file** at `FrontEnd(DashBoard)/app/.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. API Utility Integration

The frontend has an API utility at `src/utils/api.js` that handles all backend calls.

**Usage Example:**

```javascript
import api from '../utils/api';

// Get all blogs
const blogs = await api.blogs.getAll(1, 10);

// Create blog
const newBlog = await api.blogs.create({
  title: 'My Blog',
  content: 'Blog content here',
  tags: ['react', 'javascript'],
  status: 'published'
});

// Get user profile
const profile = await api.profile.get();
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile

### Blogs
- `GET /api/blogs` - Get all published blogs (paginated)
- `POST /api/blogs` - Create new blog (auth required)
- `GET /api/blogs/:id` - Get single blog
- `PUT /api/blogs/:id` - Update blog (auth required)
- `DELETE /api/blogs/:id` - Delete blog (auth required)
- `POST /api/blogs/:id/like` - Like/unlike blog (auth required)
- `POST /api/blogs/:id/comment` - Add comment to blog (auth required)
- `GET /api/blogs/search?query=...` - Search blogs
- `GET /api/blogs/category/:category` - Get blogs by category

### Profile
- `GET /api/profile` - Get current user profile
- `PUT /api/profile` - Update profile
- `GET /api/profile/:userId/blogs` - Get user's blogs

### My Blogs
- `GET /api/my-blogs` - Get all user blogs (published + drafts)
- `GET /api/my-blogs/published` - Get only published blogs
- `GET /api/my-blogs/drafts` - Get only draft blogs

### Home
- `GET /api/home/stats` - Get dashboard statistics
- `GET /api/home/trending` - Get trending blogs
- `GET /api/home/recent` - Get recent blogs
- `GET /api/home/activity` - Get user activity

### Explore
- `GET /api/explore` - Get blogs to explore (paginated)
- `GET /api/explore/tag/:tag` - Get blogs by tag
- `GET /api/explore/trending` - Get trending blogs

### Notifications
- `GET /api/notifications` - Get all notifications
- `POST /api/notifications/:id/read` - Mark notification as read
- `POST /api/notifications/read-all` - Mark all as read

### Saved Blogs
- `GET /api/saved-blogs` - Get saved blogs
- `POST /api/saved-blogs` - Save a blog
- `DELETE /api/saved-blogs/:id` - Unsave a blog

### Topics
- `GET /api/topics` - Get all topics
- `GET /api/topics/:id` - Get single topic
- `POST /api/topics/:id/follow` - Follow topic
- `POST /api/topics/:id/unfollow` - Unfollow topic

### Users
- `GET /api/users/:id` - Get user profile
- `GET /api/users/:userId/followers` - Get followers
- `POST /api/users/:userId/follow` - Follow user
- `POST /api/users/:userId/unfollow` - Unfollow user

## File Structure

### Backend
```
ProjectBackend/
├── controller/           # Business logic
│   ├── authController.js
│   ├── blogController.js
│   ├── profileController.js
│   ├── myBlogsController.js
│   ├── homeController.js
│   ├── exploreController.js
│   └── ...
├── model/               # MongoDB schemas
│   ├── User.js
│   ├── Blog.js
│   ├── Comment.js
│   ├── Notification.js
│   ├── SavedBlog.js
│   ├── Topic.js
│   └── Follow.js
├── routes/              # API endpoints
│   ├── authRoutes.js
│   ├── blogRoutes.js
│   ├── profileRoutes.js
│   ├── myBlogsRoutes.js
│   ├── homeRoutes.js
│   └── ...
├── middleware/          # Auth & validation
│   └── authMiddleware.js
├── server.js           # Express app setup
└── package.json
```

### Frontend Integration
```
FrontEnd(DashBoard)/app/
├── src/
│   ├── utils/
│   │   └── api.js          # API utility (CREATED)
│   ├── context/
│   │   └── AuthContext.jsx # Auth state management
│   ├── pages/
│   │   ├── ProfilePage.jsx      # Uses API
│   │   ├── CreateBlog.jsx       # Uses API
│   │   ├── ExploreBlogsPage.jsx # Uses API
│   │   └── ...
│   └── .env            # API URL configuration
```

## Common Integration Patterns

### 1. Fetch User's Blogs in ProfilePage

```javascript
import { useEffect, useState } from 'react';
import api from '../utils/api';

const ProfilePage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await api.myBlogs.getAll();
        setBlogs(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchBlogs();
  }, []);

  // Rest of component...
};
```

### 2. Create Blog in CreateBlog

```javascript
const handlePublish = async (isDraft = false) => {
  try {
    const response = await api.blogs.create({
      title: formData.title,
      content: formData.content,
      tags: formData.tags.split(','),
      status: isDraft ? 'draft' : 'published'
    });
    
    alert('Blog published successfully!');
    navigate('/blogverse/profile');
  } catch (error) {
    alert('Error: ' + error.message);
  }
};
```

### 3. Fetch Blogs in ExploreBlogsPage

```javascript
useEffect(() => {
  const fetchBlogs = async () => {
    try {
      const data = await api.explore.getAll(page);
      setBlogs(data.blogs);
    } catch (error) {
      console.error('Error:', error);
    }
  };
  
  fetchBlogs();
}, [page]);
```

## Database Seeding (Optional)

To seed some initial data:

```bash
# Create a seed script in ProjectBackend/seed.js
# Then run: node seed.js
```

## Testing the Backend

Use Postman or curl to test endpoints:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"password123"}'

# Get blogs
curl http://localhost:5000/api/blogs

# Create blog (with token)
curl -X POST http://localhost:5000/api/blogs \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"My Blog","content":"Content here","tags":["react"]}'
```

## Environment Variables Reference

### Backend (.env)
```
PORT=5000                                    # Server port
MONGODB_URI=mongodb://localhost:27017/blogverse  # MongoDB connection
JWT_SECRET=your_secret_key                  # JWT signing key
JWT_EXPIRE=7d                                # Token expiration
NODE_ENV=development                         # Environment
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api # Backend API URL
```

## Troubleshooting

1. **MongoDB Connection Error**
   - Make sure MongoDB is running: `mongod`
   - Check connection string in .env

2. **CORS Issues**
   - Backend CORS is configured in server.js
   - Ensure frontend .env has correct API URL

3. **JWT Errors**
   - Token must be sent in Authorization header: `Authorization: Bearer token`
   - Check JWT_SECRET matches between issuing and verification

4. **Port Already in Use**
   - Change PORT in .env to different port (e.g., 5001)

## Next Steps

1. ✅ Start MongoDB
2. ✅ Install dependencies: `npm install` (both backend and frontend)
3. ✅ Create .env files
4. ✅ Start backend: `npm run dev` (from ProjectBackend)
5. ✅ Start frontend: `npm run dev` (from FrontEnd/app)
6. ✅ Test authentication flow
7. ✅ Create, read, update, delete blogs
8. ✅ Test all API endpoints

---
For detailed API documentation, see `ProjectBackend/API_DOCUMENTATION.md`
