import app from './app.js';
import http from 'http';
import { Server } from 'socket.io';
import { db } from './config/db.js';
import { setupSocket } from './socket/socket.js';

const port = process.env.PORT || 5000;
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5174"],
  },
});

//setup socket
setupSocket(io);

//db connection
db();

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

