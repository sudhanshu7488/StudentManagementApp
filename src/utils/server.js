import {createServer} from 'http';
import {Server} from 'socket.io';
const server = createServer();
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});
const connectedUsers = {};
io.on('connection', socket => {
  const {role, userId} = socket.handshake.auth;
  connectedUsers[userId] = socket.id;
  console.log(`${role} connected with ID ${userId}: ${socket.id}`);
  socket.on('chat message', msg => {
    console.log('Message received:', msg);
    const receiverSocketId = connectedUsers[msg.to];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('chat message', msg);
    }
    socket.emit('chat message', msg);
  });
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    for (const id in connectedUsers) {
      if (connectedUsers[id] === socket.id) {
        delete connectedUsers[id];
        break;
      }
    }
  });
});
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Socket.IO server running on port ${PORT}`);
});
