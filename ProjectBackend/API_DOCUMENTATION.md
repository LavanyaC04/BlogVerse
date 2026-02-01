# BlogVerse Backend API Documentation

Complete backend API for all dashboard pages with database models and routes.

## Setup

1. Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/blogverse
PORT=5000
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
```

2. Install dependencies:
```bash
npm install
```

3. Start server:
```bash
npm run dev
```

## Database Models

### User
- `name`, `email`, `password` (required)
- `avatar`, `bio`, `location`, `skills`
- `role` (enum: user, admin)
- `settings` (theme, notifications, emailUpdates, newsletter)
- Timestamps

### Blog
- `title`, `content`, `excerpt` (required)
- `author` (ref to User)
- `category`, `tags`, `image`
- `views`, `likes[]`, `comments[]`
- `status` (draft, published)
- Timestamps

### Notification
- `userId` (ref to User)
- `type` (comment, like, follower, blog_update)
- `message`, `read`
- `relatedBlogId`, `relatedUserId`
- Timestamps

### SavedBlog
- `userId`, `blogId` (unique compound index)
- Timestamps

### Comment
- `blogId`, `userId`
- `comment` text
- Timestamps

### Topic
- `name` (unique), `description`, `icon`
- `blogCount`
- Timestamps

### Follow
- `followerId`, `followingId` (unique compound)
- Timestamps

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user

### Blogs (`/api/blogs`)
- `GET /` - Get all published blogs
- `POST /` - Create blog (auth required)
- `GET /:id` - Get single blog (increments views)
- `PUT /:id` - Update blog (auth required)
- `DELETE /:id` - Delete blog (auth required)

### Home/Dashboard (`/api/home`)
- `GET /stats` - Get user's blog stats (auth required)
- `GET /activity` - Get recent activity (auth required)
- `GET /trending` - Get trending blogs (public)
- `GET /recent` - Get recent blogs (public)

### Profile (`/api/profile`)
- `GET /profile` - Get user profile (auth required)
- `PUT /profile` - Update profile (auth required)
- `GET /stats` - Get profile stats (auth required)
- `GET /blogs` - Get user's blogs (auth required)

### My Blogs (`/api/my-blogs`)
- `GET /` - Get all user's blogs (auth required)
- `GET /drafts` - Get draft blogs (auth required)
- `GET /published` - Get published blogs (auth required)
- `GET /stats` - Get blog statistics (auth required)

### Explore/Browse (`/api/explore`)
- `GET /blogs` - Get all blogs with filters (public)
- `GET /:blogId` - Get single blog (public)
- `PUT /:blogId/like` - Like/unlike blog (auth required)
- `POST /:blogId/comments` - Add comment (auth required)
- `DELETE /comments/:commentId` - Delete comment (auth required)

### Saved Blogs (`/api/saved-blogs`)
- `GET /` - Get all saved blogs (auth required)
- `POST /` - Save blog (auth required)
- `DELETE /:blogId` - Remove saved blog (auth required)
- `GET /:blogId/check` - Check if blog is saved (auth required)

### Notifications (`/api/notifications`)
- `GET /` - Get all notifications (auth required)
- `PUT /:notificationId/read` - Mark as read (auth required)
- `PUT /mark-all-read` - Mark all as read (auth required)
- `DELETE /:notificationId` - Delete notification (auth required)

### Settings (`/api/settings`)
- `GET /` - Get settings (auth required)
- `PUT /password` - Change password (auth required)
- `PUT /email` - Update email (auth required)
- `PUT /` - Update settings (theme, notifications) (auth required)

### Topics (`/api/topics`)
- `GET /` - Get all topics (public)
- `GET /:topicName` - Get single topic (public)
- `GET /:topicName/blogs` - Get blogs by topic (public)

### Users (`/api/users`)
- `GET /` - Get all users (public)

## Authentication

Send JWT token in header:
```
Authorization: Bearer <token>
```

Token includes `userId` which is automatically available in routes as `req.userId`.

## Response Format

Success:
```json
{
  "message": "Success message",
  "data": {}
}
```

Error:
```json
{
  "error": "Error message"
}
```

## Dashboard Page Mapping

| Page | Routes |
|------|--------|
| BlogVerseHome | `/api/home/stats`, `/api/home/activity`, `/api/home/trending`, `/api/home/recent` |
| CreateBlog | `POST /api/blogs` |
| MyBlogsPage | `/api/my-blogs/*` |
| ExploreBlogsPage | `/api/explore/blogs`, `/api/explore/:blogId`, `/api/explore/:blogId/like`, `/api/explore/:blogId/comments` |
| SingleBlogPage | `/api/explore/:blogId`, `/api/saved-blogs/:blogId/check` |
| ProfilePage | `/api/profile/*` |
| SavedBlogsPage | `/api/saved-blogs/*` |
| NotificationsPage | `/api/notifications/*` |
| SettingsPage | `/api/settings/*` |
| TopicsPage | `/api/topics/*` |

## Notes

- All authenticated endpoints require valid JWT token
- Mongoose will auto-hash passwords on save
- Views increment automatically on blog fetch
- Likes toggle on like endpoint
- Comments are fully manageable
