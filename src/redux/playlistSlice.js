import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'https://vidly-4xk8.onrender.com';

// Async thunk for fetching playlists
export const fetchPlaylists = createAsyncThunk(
  'playlists/fetchAll',
  async () => {
    const response = await axios.get(`${API_URL}/api/videos/playlists/all`);
    return response.data.playlists;
  }
);

// Async thunk for fetching a playlist by ID
export const getPlaylistById = createAsyncThunk('playlists/getById', async (playlistId) => {
  const response = await axios.get(`${API_URL}/api/videos/playlist/${playlistId}`);
  console.log(response.data)
  return response.data.playlist;
});

// Async thunk for creating a playlist
export const createPlaylist = createAsyncThunk(
  'playlist/create',
  async (playlistData, { getState, rejectWithValue }) => {
    const token = getState().auth.token;  // Retrieve token from state
    try {
      const response = await axios.post(
        '${API_URL}/api/videos/playlist/create', 
        playlistData,
        {
          headers: {
            Authorization: `Bearer ${token}`,  // Pass the token in the Authorization header
          }
        }
      );
      return response.data.playlist;  // Return the playlist data if successful
    } catch (error) {
      return rejectWithValue(error.response.data);  // Return error data if failed
    }
  }
);


// Async thunk for updating a playlist


// redux/playlistSlice.js

// Async thunk to update the playlist
// Async action to update the playlist
export const updatePlaylist = createAsyncThunk(
  'playlist/updatePlaylist',
  async ({ playlistId, formData, token }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/api/videos/playlist/update/${playlistId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('API Response:', response.data);
      return response.data; // Return updated playlist data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk for deleting a playlist
export const deletePlaylist = createAsyncThunk(
  'playlists/deletePlaylist',
  async (playlistId, { getState, rejectWithValue }) => {
    const { auth } = getState(); // Get auth state
    const token = auth?.token;   // Extract token

    try {
      const response = await axios.delete(
        `${API_URL}/api/videos/playlist/${playlistId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`, // Include token in headers
          },
        }
      );
      return response.data; // Return success response
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to delete playlist');
    }
  }
);


const initialState = {
  playlists: [],         // Array to store all playlists
  selectedPlaylist: null,
  playlist: null, // Object to store the currently selected playlist
  loading: false,         // Boolean for loading state
  error: null,            // String for error messages
};

const playlistSlice = createSlice({
  name: 'playlist',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all playlists
      .addCase(fetchPlaylists.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPlaylists.fulfilled, (state, action) => {
        state.loading = false;
        state.playlists = action.payload;
      })
      .addCase(fetchPlaylists.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Fetch playlist by ID
      .addCase(getPlaylistById.pending, (state) => {
        state.loading = true;
      })
      .addCase(getPlaylistById.fulfilled, (state, action) => {
        console.log('Payload:', action.payload);
        state.loading = false;
        state.selectedPlaylist = action.payload;
      })
      .addCase(getPlaylistById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Create a playlist
      .addCase(createPlaylist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPlaylist.fulfilled, (state, action) => {
        state.loading = false;
        state.playlists.push(action.payload);  // Add the new playlist to the list
      })
      .addCase(createPlaylist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message || 'Failed to create playlist';
      })
      // Update a playlist
      .addCase(updatePlaylist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePlaylist.fulfilled, (state, action) => {
        state.loading = false;
        console.log('Updated Playlist in Reducer:', action.payload); // Log payload here
        
        state.playlists = state.playlists.map(playlist => 
          playlist._id === action.payload._id ? action.payload : playlist
        );
        state.selectedPlaylist = action.payload; // Update selected playlist if needed
      })

      .addCase(updatePlaylist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete a playlist
      .addCase(deletePlaylist.pending, (state) => {
        state.loading = true;
      })
      .addCase(deletePlaylist.fulfilled, (state, action) => {
        state.loading = false;
        state.playlists = state.playlists.filter(playlist => playlist._id !== action.payload.playlistId);
      })

        
      .addCase(deletePlaylist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default playlistSlice.reducer;
