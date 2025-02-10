import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import profileReducer from './profileSlice'; // Adjust the path to where your profileSlice is located
import videoReducer from './videoSlice';
import categoriesReducer from './categorySlice';
import uiReducer from './uiSlice';
import notificationReducer from './notificationSlice';
import playlistReducer from './playlistSlice'; // Import the playlist slice

// Configure the Redux store
const store = configureStore({
    reducer: {
        auth: authReducer, 
        profile: profileReducer,
        videos: videoReducer,
        categories: categoriesReducer,
        ui: uiReducer,
        notifications: notificationReducer, 
        playlist: playlistReducer, // Add playlists reducer here
    },
});

export default store;
