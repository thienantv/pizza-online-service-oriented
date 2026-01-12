require('dotenv').config();
const { app } = require('./src/app');
const { Server } = require('socket.io');

const PORT = process.env.PORT || 3000;
const server = require('http').createServer(app);

const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true
  }
});

// Initialize Socket.IO handlers
const { initializeSocketHandlers } = require('./src/socket');
initializeSocketHandlers(io);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
  console.log(`Database: ${process.env.DB_NAME}`);
});
