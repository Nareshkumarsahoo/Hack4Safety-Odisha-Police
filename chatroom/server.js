const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Updated Security middleware with proper CSP
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      scriptSrcAttr: ["'unsafe-inline'"],
      connectSrc: ["'self'", "ws:", "wss:"],
      imgSrc: ["'self'", "data:"]
    }
  }
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100
});
app.use(limiter);

// Serve static files
app.use(express.static('public'));
app.use(express.json());

// In-memory storage
const activeRooms = new Map();
const userSessions = new Map();

// Pre-defined room credentials for testing
const roomCredentials = {
  'investigation-room-1': bcrypt.hashSync('police123', 10),
  'tactical-briefing': bcrypt.hashSync('secure456', 10),
  'chief-meeting': bcrypt.hashSync('admin789', 10)
};

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/chat', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'chat.html'));
});

app.get('/meeting', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'meeting.html'));
});

// API endpoint to verify room credentials
app.post('/api/verify-room', (req, res) => {
  const { roomId, password, userName } = req.body;
  console.log('Verifying room access:', { roomId, userName });
  
  if (!roomCredentials[roomId]) {
    return res.json({ success: false, message: 'Room not found' });
  }
  
  if (bcrypt.compareSync(password, roomCredentials[roomId])) {
    const sessionId = generateSessionId();
    userSessions.set(sessionId, { 
      roomId, 
      userName: userName || 'Anonymous Officer',
      timestamp: Date.now() 
    });
    
    console.log('Session created:', sessionId, 'for room:', roomId);
    
    res.json({ 
      success: true, 
      sessionId,
      roomId,
      userName: userName || 'Anonymous Officer',
      message: 'Access granted' 
    });
  } else {
    res.json({ success: false, message: 'Invalid password' });
  }
});

// API to validate session
app.post('/api/validate-session', (req, res) => {
  const { sessionId, roomId } = req.body;
  console.log('Validating session:', sessionId, 'for room:', roomId);
  
  const session = userSessions.get(sessionId);
  
  if (session && session.roomId === roomId) {
    // Update timestamp
    session.timestamp = Date.now();
    res.json({ 
      success: true, 
      roomId: session.roomId,
      userName: session.userName 
    });
  } else {
    res.json({ success: false, message: 'Invalid session' });
  }
});

// Socket.io for real-time communication
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Join room with session validation
  socket.on('join-room', (data) => {
    const { sessionId, roomId } = data;
    console.log('Join room request:', { sessionId, roomId, socketId: socket.id });
    
    const session = userSessions.get(sessionId);
    
    if (session && session.roomId === roomId) {
      socket.join(roomId);
      socket.roomId = roomId;
      socket.userName = session.userName;
      socket.sessionId = sessionId;
      
      // Update session timestamp
      session.timestamp = Date.now();
      
      // Notify others in the room
      socket.to(roomId).emit('user-joined', {
        userName: socket.userName,
        message: `${socket.userName} joined the room`,
        timestamp: new Date().toISOString(),
        userCount: getRoomUserCount(roomId)
      });
      
      // Send room history to new user
      if (activeRooms.has(roomId)) {
        socket.emit('room-history', activeRooms.get(roomId).messages);
      } else {
        activeRooms.set(roomId, { messages: [], users: new Set() });
      }
      
      // Add user to room users
      activeRooms.get(roomId).users.add(socket.id);
      
      // Send current user list
      updateUserList(roomId);
      
      console.log(`User ${socket.userName} joined room: ${roomId}`);
      
      // Send success confirmation
      socket.emit('join-success', {
        roomId: roomId,
        userName: socket.userName
      });
      
    } else {
      console.log('Invalid session for room join:', sessionId, roomId);
      socket.emit('join-error', 'Invalid session or room access. Please login again.');
    }
  });

  // Handle chat messages
  socket.on('send-message', (data) => {
    if (!socket.roomId || !userSessions.get(socket.sessionId)) {
      socket.emit('error', 'Session expired. Please refresh.');
      return;
    }
    
    const { message, type = 'text' } = data;
    
    const messageData = {
      id: generateMessageId(),
      userName: socket.userName,
      message: message,
      type: type,
      timestamp: new Date().toISOString(),
      socketId: socket.id
    };
    
    // Store message in room history
    if (!activeRooms.has(socket.roomId)) {
      activeRooms.set(socket.roomId, { messages: [], users: new Set() });
    }
    
    const room = activeRooms.get(socket.roomId);
    room.messages.push(messageData);
    
    // Keep only last 100 messages
    if (room.messages.length > 100) {
      room.messages = room.messages.slice(-100);
    }
    
    // Update session timestamp
    const session = userSessions.get(socket.sessionId);
    if (session) {
      session.timestamp = Date.now();
    }
    
    // Broadcast to room
    io.to(socket.roomId).emit('new-message', messageData);
  });

  // Handle user typing
  socket.on('typing', (isTyping) => {
    if (socket.roomId) {
      socket.to(socket.roomId).emit('user-typing', {
        userName: socket.userName,
        isTyping: isTyping
      });
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    if (socket.roomId && socket.userName) {
      // Remove user from room
      if (activeRooms.has(socket.roomId)) {
        activeRooms.get(socket.roomId).users.delete(socket.id);
      }
      
      socket.to(socket.roomId).emit('user-left', {
        userName: socket.userName,
        message: `${socket.userName} left the room`,
        timestamp: new Date().toISOString(),
        userCount: getRoomUserCount(socket.roomId)
      });
      
      updateUserList(socket.roomId);
    }
    console.log('User disconnected:', socket.id);
  });
});

// Utility functions
function generateSessionId() {
  return 'sess_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now().toString(36);
}

function generateMessageId() {
  return 'msg_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function getRoomUserCount(roomId) {
  if (activeRooms.has(roomId)) {
    return activeRooms.get(roomId).users.size;
  }
  return 0;
}

function updateUserList(roomId) {
  if (activeRooms.has(roomId)) {
    const room = activeRooms.get(roomId);
    const userList = Array.from(room.users).map(socketId => {
      const socket = io.sockets.sockets.get(socketId);
      return socket ? socket.userName : 'Unknown';
    });
    
    io.to(roomId).emit('user-list-update', userList);
  }
}

// Clean up old sessions every 30 minutes
setInterval(() => {
  const now = Date.now();
  let cleanedCount = 0;
  
  for (const [sessionId, session] of userSessions.entries()) {
    if (now - session.timestamp > 30 * 60 * 1000) { // 30 minutes
      userSessions.delete(sessionId);
      cleanedCount++;
    }
  }
  
  if (cleanedCount > 0) {
    console.log(`Cleaned up ${cleanedCount} expired sessions`);
  }
}, 30 * 60 * 1000);

const PORT = process.env.PORT || 3003;
server.listen(PORT, () => {
  console.log(`Police Meeting App running on port ${PORT}`);
  console.log('Available test rooms:');
  console.log('- investigation-room-1 / police123');
  console.log('- tactical-briefing / secure456');
  console.log('- chief-meeting / admin789');
});