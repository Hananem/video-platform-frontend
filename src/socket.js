import { io } from 'socket.io-client';
import { useSelector } from 'react-redux';

// Initialize socket to be used later
let socket;

const setupSocket = (userId) => {
  if (userId) {
      if (!socket) {
          socket = io('https://vidly-4xk8.onrender.com', {
              transports: ['websocket'],
              query: { userId }, // Pass the userId when connecting
          });

          // Emit join event with user ID
          socket.emit('join', userId);

          // Check socket connection in the console
          socket.on('connect', () => {
              console.log(`Socket connected: ${socket.id}`);
          });

          // Listen for notifications
          socket.on('receiveNotification', (data) => {
              console.log('Notification received:', data);
          });

          // Listen for 'userOnline' event
          socket.on('userOnline', (data) => {
              console.log('User status changed:', data); // Log status change
              if (data.status) {
                  console.log(`User with ID ${data.userId} is now online`);
              } else {
                  console.log(`User with ID ${data.userId} is now offline`);
              }
          });
      }
  } else {
      console.log('User not authenticated or userId not available');
  }
};


export { socket, setupSocket };
