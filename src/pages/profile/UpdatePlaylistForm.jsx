import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { fetchPlaylists } from '../../redux/playlistSlice';
import { fetchUserProfile } from '../../redux/profileSlice'; // Ensure this action works correctly
import Draggable from 'react-draggable';
import { updatePlaylist } from '../../redux/playlistSlice'; 
const UpdatePlaylistForm = ({ playlistId, playlist, token, closeModal }) => {

  const [title, setTitle] = useState(playlist?.title || '');
  const [description, setDescription] = useState(playlist?.description || '');
  const [selectedVideos, setSelectedVideos] = useState(playlist?.videos?.map(video => video._id) || []); // Store only video IDs
  const [thumbnail, setThumbnail] = useState(null);
  
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.profile); // Ensure loading is handled
  const userId = useSelector((state) => state.auth?.user?._id);
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    if (userId && !user) {
      dispatch(fetchUserProfile(userId)); // Fetch user profile only if it's not available
    }
  }, [dispatch, userId, user]); // Include user dependency to prevent multiple fetches

  // Handle dragging and dropping videos
  const handleDrop = (videoId, target) => {
    if (target === 'selected') {
      if (!selectedVideos.includes(videoId)) {
        setSelectedVideos((prev) => [...prev, videoId]);
      }
    } else if (target === 'available') {
      setSelectedVideos((prev) => prev.filter((id) => id !== videoId));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (thumbnail && !thumbnail.type.startsWith('image/')) {
      alert('Please upload a valid image file');
      return;
    }
    
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('videos', JSON.stringify(selectedVideos));
    if (thumbnail) {
      formData.append('thumbnail', thumbnail);
    }
  
    dispatch(updatePlaylist({ playlistId, formData, token }))
    .then((result) => {
      console.log('Result from updatePlaylist:', result); // Log the full result
  
      if (result.meta.requestStatus === 'fulfilled') {
        console.log('Playlist updated:', result.payload); // Log the updated playlist
        dispatch(fetchPlaylists()); // Fetch updated playlists
        closeModal(); // Close modal after update
        navigate(`/playlist/${playlistId}`); // Navigate to the updated playlist page
      } else {
        console.error('Error updating playlist:', result.payload);
      }
      
    })
    .catch((err) => console.error('Error updating playlist:', err)); // Log any errors that occur
  
    
  };
  
  

  // Check loading state and user data
  if (loading) {
    return <p>Loading...</p>;
  }

  // Check for error in fetching user data
  if (error) {
    return <p className="text-red-500">Error loading profile: {error}</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-primary">
      <h2 className="text-xl font-semibold">Edit Playlist</h2>

      <input 
        type="text" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        placeholder="Playlist Title"
        className="border bg-transparent p-2 w-full"
      />

      <textarea 
        value={description} 
        onChange={(e) => setDescription(e.target.value)} 
        placeholder="Playlist Description"
        className="border bg-transparent p-2 w-full  p-2"
         rows="5"
      />

      <div className="flex flex-col md:flex-row justify-between mb-4">
        <div className="w-full md:w-[48%] p-4 border rounded-md">
          <h2 className="text-lg font-medium mb-2">Available Videos</h2>
          {user?.videos?.length > 0 ? (
            <ul className="space-y-2">
              {user.videos
                .filter((video) => !selectedVideos.includes(video._id)) // Only show videos not already selected
                .map((video) => (
                  <Draggable
                    key={video._id}
                    onStop={() => handleDrop(video._id, 'selected')}
                  >
                    <li className="bg-transparent p-2 flex items-center gap-x-2 border rounded-md cursor-pointer">
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-[100px] h-[50px] object-cover rounded-lg"
                      />
                     <span className="text-lg">{video?.title?.length > 18 ? video?.title?.slice(0, 18) + "..." : video?.title}</span>
                    </li>
                  </Draggable>
                ))}
            </ul>
          ) : (
            <p>No videos available.</p>
          )}
        </div>

        <div className="w-full md:w-[48%] p-4 border rounded-md">
          <h2 className="text-lg font-medium mb-2">Selected Videos</h2>
          {selectedVideos.length > 0 ? (
            <ul className="space-y-2">
              {user.videos
                .filter((video) => selectedVideos.includes(video._id)) // Only show selected videos
                .map((video) => (
                  <Draggable
                    key={video._id}
                    onStop={() => handleDrop(video._id, 'available')}
                  >
                    <li className="p-2 flex items-center gap-x-2 border rounded-md cursor-pointer">
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-[100px] h-[50px] object-cover rounded-lg"
                      />
                     <span className="text-lg">{video?.title?.length > 18 ? video?.title?.slice(0, 18) + "..." : video?.title}</span>
                    </li>
                  </Draggable>
                ))}
            </ul>
          ) : (
            <p>No videos selected.</p>
          )}
        </div>
      </div>

      <input 
        type="file" 
        accept="image/*" 
        onChange={(e) => setThumbnail(e.target.files[0])} 
        className="border p-2 w-full"
      />

      <button type="submit"   className="btn btn-primary">
        Update Playlist
      </button>
    </form>
  );
};

export default UpdatePlaylistForm;









