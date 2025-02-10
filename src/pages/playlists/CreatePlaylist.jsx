import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Draggable from 'react-draggable'; 
import { fetchUserProfile } from '../../redux/profileSlice';

const CreatePlaylist = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedVideos, setSelectedVideos] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);

  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.profile);
  const token = useSelector((state) => state.auth.token);
  const userId = useSelector((state) => state.auth?.user?.user?._id);

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserProfile(userId));
    }
  }, [dispatch, userId]);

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

  const handleCreatePlaylist = async () => {
    if (selectedVideos.length === 0) {
      alert('Please select at least one video to create the playlist.');
      return;
    }

    const playlistData = new FormData();
    playlistData.append('title', title);
    playlistData.append('description', description);
    if (thumbnail) {
      playlistData.append('thumbnail', thumbnail);
    }
    selectedVideos.forEach((videoId) => {
      playlistData.append('videos[]', videoId);
    });

    try {
      const response = await fetch('https://vidly-4xk8.onrender.com/api/videos/playlist/create', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: playlistData,
      });

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        if (response.ok) {
          alert('Playlist created successfully!');
          setTitle('');
          setDescription('');
          setSelectedVideos([]);
          setThumbnail(null);
        } else {
          alert(data.message || 'Failed to create playlist.');
        }
      } else {
        const textResponse = await response.text();
        alert('Failed to create playlist. Unexpected response from the server.');
      }
    } catch (error) {
      console.error('Error creating playlist:', error);
      alert('An error occurred while creating the playlist.');
    }
  };

  return (
    <div className="p-6  mx-auto rounded-md shadow-md">
      <h1 className="text-2xl font-bold mb-4">Create Playlist</h1>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          className="w-full px-3 py-2 border rounded-md bg-transparent"
          placeholder="Enter playlist title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          className="w-full px-3 py-2 border rounded-md bg-transparent"
          placeholder="Enter playlist description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Thumbnail</label>
        <input
          type="file"
          className="w-full bg-transparent"
          onChange={(e) => setThumbnail(e.target.files[0])}
        />
      </div>
      <div className="flex justify-between mb-4">
        <div className="w-[47%] p-4 border rounded-md">
          <h2 className="text-lg font-medium mb-2">Available Videos</h2>
          {loading ? (
            <p>Loading videos...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : user?.videos?.length > 0 ? (
            <ul className="space-y-2">
              {user.videos
                .filter((video) => !selectedVideos.includes(video._id))
                .map((video) => (
                  <Draggable
                    key={video._id}
                    onStop={() => handleDrop(video._id, 'selected')}
                  >
                    <li className="p-2 flex items-center gap-x-2 border rounded-md cursor-pointer">
                    <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-[100px] h-[50px] object-cover rounded-lg"
                  />
                     {video.title.length > 30 ? video.title.slice(0, 30) + "..." : video.title}
                      </li>
                  </Draggable>
                ))}
            </ul>
          ) : (
            <p>No videos available.</p>
          )}
        </div>
        <div className="w-[47%] p-4 border rounded-md">
          <h2 className="text-lg font-medium mb-2">Selected Videos</h2>
          {selectedVideos.length > 0 ? (
            <ul className="space-y-2">
              {user.videos
                .filter((video) => selectedVideos.includes(video._id))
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
                     {video.title.length > 30 ? video.title.slice(0, 30) + "..." : video.title}
                      </li>
                  </Draggable>
                ))}
            </ul>
          ) : (
            <p>No videos selected.</p>
          )}
        </div>
      </div>
      <button
        onClick={handleCreatePlaylist}
        className="w-full btn btn-primary&&"
        disabled={loading}
      >
        {loading ? 'Creating...' : 'Create Playlist'}
      </button>
    </div>
  );
};

export default CreatePlaylist;

