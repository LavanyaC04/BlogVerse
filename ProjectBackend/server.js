const express = require('express');
const http = require('http');
const path = require('path');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const { init } = require('./socket');

dotenv.config();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database connection (Mongoose 6+ uses new URL parser and unified topology by default)
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/blogverse';
mongoose
  .connect(mongoUri)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/blogs', require('./routes/blogRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/home', require('./routes/homeRoutes'));
app.use('/api/profile', require('./routes/profileRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/saved-blogs', require('./routes/savedBlogRoutes'));
app.use('/api/settings', require('./routes/settingsRoutes'));
app.use('/api/topics', require('./routes/topicRoutes'));
app.use('/api/explore', require('./routes/exploreRoutes'));
app.use('/api/my-blogs', require('./routes/myBlogsRoutes'));

// Health/root route
app.get('/', (req, res) => {
  res.json({ message: 'BlogVerse API is running' });
});

// 404 for unhandled routes
app.use((req, res) => {
  res.status(404).json({ error: 'Not found', path: req.originalUrl });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Something went wrong!',
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 
