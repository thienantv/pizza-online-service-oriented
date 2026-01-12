const db = require('./db');

// Initialize Socket.IO event handlers
function initializeSocketHandlers(io) {
  // Main namespace for chat
  io.on('connection', (socket) => {
    console.log(`[Socket.IO] New connection: ${socket.id}`);

    // User joins chat
    socket.on('user_join', async (data) => {
      const { user_id } = data;
      socket.data.user_id = user_id;
      socket.data.isUser = true;
      socket.join(`user_${user_id}`);
      console.log(`[Socket.IO] User ${user_id} joined`);
    });

    // Admin joins chat interface
    socket.on('admin_join', () => {
      socket.data.isAdmin = true;
      socket.join('admin_room');
      console.log(`[Socket.IO] Admin joined`);
    });

    socket.on('disconnect', () => {
      console.log(`[Socket.IO] User disconnected: ${socket.id}`);
    });
  });
}

module.exports = { initializeSocketHandlers };
