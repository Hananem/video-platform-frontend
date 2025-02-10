import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// API endpoints

const APP_NAMESPACE = 'app1'; // Change this for the second website, e.g., 'app2'
const API_URL = 'https://vidly-4xk8.onrender.com';

// Helper to create unique localStorage keys
const getLocalStorageKey = (key) => `${APP_NAMESPACE}_${key}`;


// Register User
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData, thunkAPI) => {
    try {
      const response = await axios.post(`${API_URL}/api/auth/register`, userData);
      const { token, ...user } = response.data;

      // Store in localStorage with a namespace
      localStorage.setItem(getLocalStorageKey('authToken'), token);
      localStorage.setItem(getLocalStorageKey('user'), JSON.stringify(user));

      return { token, user };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
  }
);

// Login User
export const loginUser = createAsyncThunk('auth/loginUser', async (credentials, thunkAPI) => {
  try {
    const response = await axios.post(`${API_URL}/api/auth/login`, credentials);
    const { token, ...user } = response.data;

    // Store in localStorage with a namespace
    localStorage.setItem(getLocalStorageKey('authToken'), token);
    localStorage.setItem(getLocalStorageKey('user'), JSON.stringify(user));

    return { token, user };
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Login failed');
  }
});



// Upload profile photo
export const uploadProfilePhoto = createAsyncThunk(
  'profile/uploadProfilePhoto',
  async (formData, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token; // Fetch token from Redux state
      const response = await axios.post(`${API_URL}/api/auth/profile/upload-profile-photo`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data.profilePhoto;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


// Async thunk to follow/unfollow a user
export const followUser = createAsyncThunk(
  'profile/followUser',
  async (userIdToFollow, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;  // Get token from Redux state
      const response = await axios.post(
        `${API_URL}/api/profile/follow/${userIdToFollow}`, 
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,  // Send token in Authorization header
          },
        }
      );
      console.log(response.data)
      return response.data;  // Return the response data if the request is successful
    } catch (error) {
      return rejectWithValue(error.response.data);  // Return error message if the request fails
    }
  }
);

// Async thunk for toggling save/unsave
export const toggleSaveVideo = createAsyncThunk(
  'profile/toggleSaveVideo',
  async (videoId, { getState, rejectWithValue }) => {
    try {
      const { token } = getState().auth; // Get user data from auth slice
      const response = await axios.post(
        `${API_URL}/api/videos/${videoId}/save`,  // Using the API URL for the API request
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log(response.data.savedVideos)
      return response.data.savedVideos; // Return the updated savedVideos list
    } catch (error) {
      return rejectWithValue(error.response.data); // Handle error if any
    }
  }
);

// Create an async thunk to fetch suggested videos
// Create an async thunk to fetch suggested videos
export const getSuggestedVideos = createAsyncThunk(
  'videos/getSuggestedVideos',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { token } = getState().auth; // Access the token from the auth slice
      const response = await axios.get(`${API_URL}/api/profile`, {
        headers: {
          Authorization: `Bearer ${token}`, // Pass token in Authorization header
        },
      });
      return response.data.videos; // Assuming the response contains the videos array
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message);
    }
  }
);


// Create an async thunk to fetch videos from followed users
export const getFollowedUsersVideos = createAsyncThunk(
  'videos/getFollowedUsersVideos',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { token } = getState().auth;
      
      if (!token) {
        return rejectWithValue({ message: 'User not authenticated' });
      }

      const response = await axios.get(`${API_URL}/api/followed`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      return response.data.videos; // Assuming the response contains the videos array
    } catch (error) {
      // Send back error response as an object with message
      return rejectWithValue({
        message: error.response ? error.response.data : error.message,
      });
    }
  }
);






// Async Thunks for removing follower and following
export const removeFollower = createAsyncThunk(
  'user/removeFollower',
  async (followerId, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token; // Access token from auth slice
      const response = await axios.delete(`${API_URL}/api/profile/remove-follower/${followerId}`, {
        headers: { Authorization: `Bearer ${token}` }, // Pass token in headers
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Error removing follower');
    }
  }
);

// Async thunk to delete the profile
export const deleteProfile = createAsyncThunk(
  'profile/deleteProfile',
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;  // Access token from the Redux state
      const response = await axios.delete(`${API_URL}/api/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,  // Use Bearer token in the Authorization header
        },
      });
      return response.data;  // Return the response data if successful
    } catch (error) {
      return rejectWithValue(error.response.data);  // Return error message if the request fails
    }
  }
);


export const removeFollowing = createAsyncThunk(
  'user/removeFollowing',
  async (followingId, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token; // Access token from auth slice
      const response = await axios.delete(`${API_URL}/api/profile/remove-following/${followingId}`, {
        headers: { Authorization: `Bearer ${token}` }, // Pass token in headers
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Error removing following');
    }
  }
);
// Slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: JSON.parse(localStorage.getItem(getLocalStorageKey('user'))) || null,
    token: localStorage.getItem(getLocalStorageKey('authToken')) || null,
    suggestedVideos: [],
    followedUsersVideos: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.suggestedVideos = [];
      state.followedUsersVideos = [];

      // Remove namespaced keys
      localStorage.removeItem(getLocalStorageKey('authToken'));
      localStorage.removeItem(getLocalStorageKey('user'));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        // Persist updated token and user with the namespaced keys
        localStorage.setItem(getLocalStorageKey('authToken'), action.payload.token);
        localStorage.setItem(getLocalStorageKey('user'), JSON.stringify(action.payload.user));
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        // Persist updated token and user with the namespaced keys
        localStorage.setItem(getLocalStorageKey('authToken'), action.payload.token);
        localStorage.setItem(getLocalStorageKey('user'), JSON.stringify(state.user));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

        // Upload profile photo
            .addCase(uploadProfilePhoto.pending, (state) => {
              state.loading = true;
            })
            .addCase(uploadProfilePhoto.fulfilled, (state, action) => {
              state.loading = false;
              if (state.user) {
                state.user.user.profilePhoto = action.payload;
                localStorage.setItem(getLocalStorageKey('user'), JSON.stringify(state.user)); 
              }
            })
            .addCase(uploadProfilePhoto.rejected, (state, action) => {
              state.loading = false;
              state.error = action.payload;
            })

            .addCase(deleteProfile.fulfilled, (state, action) => {
              state.loading = false;
              state.user = null;  // Clear user profile data after successful deletion
              state.token = null;  // Clear token as the user is deleted
              localStorage.removeItem(getLocalStorageKey('authToken'));  // Clean up token in localStorage
              localStorage.removeItem(getLocalStorageKey('user'));  // Clean up user data in localStorage
              state.error = null;  // Reset any error messages
            })
                
                

      .addCase(followUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(followUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user.user.following = action.payload.following; // Update following list
        // Persist updated user with the namespaced key
        localStorage.setItem(getLocalStorageKey('user'), JSON.stringify(state.user)); 
      })
      .addCase(followUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(toggleSaveVideo.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(toggleSaveVideo.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user.user.savedVideos = action.payload;
        // Persist updated user with the namespaced key
        localStorage.setItem(getLocalStorageKey('user'), JSON.stringify(state.user)); 
      })
      .addCase(toggleSaveVideo.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(removeFollower.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFollower.fulfilled, (state, action) => {
        state.loading = false;
        state.user.user.followers = action.payload.followers;
        // Persist updated user with the namespaced key
        localStorage.setItem(getLocalStorageKey('user'), JSON.stringify(state.user)); 
      })
      .addCase(removeFollower.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(removeFollowing.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFollowing.fulfilled, (state, action) => {
        state.loading = false;
        state.user.user.following = action.payload.following;
        // Persist updated user with the namespaced key
        localStorage.setItem(getLocalStorageKey('user'), JSON.stringify(state.user)); 
      })
      .addCase(removeFollowing.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getSuggestedVideos.pending, (state) => {
        state.loading = true;
      })
      .addCase(getSuggestedVideos.fulfilled, (state, action) => {
        state.loading = false;
        state.suggestedVideos = action.payload;
        state.error = null;
      })
      .addCase(getSuggestedVideos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getFollowedUsersVideos.pending, (state) => {
        state.loading = true;
      })
      .addCase(getFollowedUsersVideos.fulfilled, (state, action) => {
        state.loading = false;
        state.followedUsersVideos = action.payload;
        state.error = null;
      })
      .addCase(getFollowedUsersVideos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});



export const { logout } = authSlice.actions;
export default authSlice.reducer;
