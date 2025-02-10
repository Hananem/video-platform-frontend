// socket.js
import { io } from 'socket.io-client';

const socket = io('https://vidly-4xk8.onrender.com', {
  transports: ['websocket'],
});

export default socket;