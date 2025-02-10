import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchNotifications,
  markNotificationAsRead,
  deleteNotification,
} from '../redux/notificationSlice';
import socket from './socket';
import { CiTrash } from "react-icons/ci";

const Notifications = () => {
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.auth?.user?.user?._id); // Get userId from Redux
  const { notifications = [], status, error } = useSelector((state) => state.notifications || {});


  useEffect(() => {
    if (userId) { // Check if user is logged in
      dispatch(fetchNotifications(userId)); // Fetch notifications only if userId exists
    }

    socket.on('receiveNotification', (notification) => {
      if (notification.userId === userId) {
        dispatch(fetchNotifications(userId)); // Refresh notifications if relevant
      }
    });

    return () => {
      socket.off('receiveNotification');
    };
  }, [dispatch, userId]);

  const handleMarkAsRead = (notificationId) => {
    dispatch(markNotificationAsRead(notificationId));
  };

  const handleDeleteNotification = (notificationId) => {
    dispatch(deleteNotification(notificationId));
  };

  if (!userId) {
    return <div>Please log in to view notifications.</div>; // Show a message if no user is logged in
  }

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (status === 'failed') {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Notifications</h1>
      <ul>
        {notifications?.map((notification) => (
          <li key={notification?._id}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={notification.sender?.profilePhoto?.url}
                  alt="User"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p>{notification?.message}</p>
                  - {new Date(notification?.createdAt).toLocaleString()}
                </div>

                <button onClick={() => handleMarkAsRead(notification?._id)}>
                  Mark as Read
                </button>
              </div>
              <button onClick={() => handleDeleteNotification(notification?._id)}>
                <CiTrash />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notifications;

