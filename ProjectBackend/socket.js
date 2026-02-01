const socketIo = require('socket.io');

let io;

const init = (server) => {
  io = socketIo(server, {
    cors: {
      origin: '*', // Allow all origins for now
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
    },
  });

  io.on('connection', (socket) => {
    console.log('New client connected', socket.id);

    // Join a user-specific room for private notifications
    socket.on('join_user_room', (userId) => {
      if (userId) {
        socket.join(`user_${userId}`);
        console.log(`Socket ${socket.id} joined user room: user_${userId}`);
      }
    });

    // Join a blog-specific room for real-time updates (comments, likes)
    socket.on('join_blog_room', (blogId) => {
      if (blogId) {
        socket.join(`blog_${blogId}`);
        console.log(`Socket ${socket.id} joined blog room: blog_${blogId}`);
      }
    });

    socket.on('leave_blog_room', (blogId) => {
      if (blogId) {
        socket.leave(`blog_${blogId}`);
        console.log(`Socket ${socket.id} left blog room: blog_${blogId}`);
      }
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected', socket.id);
    });
  });

  return io;
};

const getIo = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};

module.exports = { init, getIo };
