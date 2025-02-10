import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Draggable from 'react-draggable'; // Import react-draggable
import { fetchUserProfile } from '../../redux/profileSlice';
import { fetchPlaylist, updatePlaylist } from '../../redux/playlistSlice';
import { useParams, useNavigate } from 'react-router-dom';

const UpdatePlaylist = () => {
    const { playlistId } = useParams(); // Get playlistId from URL params
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [playlistVideos, setPlaylistVideos] = useState([]); // State to hold videos selected for the playlist
    const [thumbnail, setThumbnail] = useState(null); // State to store the thumbnail image
    const { user, loading, error } = useSelector((state) => state.profile);
    const { playlist, playlistLoading, playlistError } = useSelector((state) => state.playlists);

    const userId = useSelector((state) => state.auth?.user?.user?._id);

    useEffect(() => {
        if (userId) {
            dispatch(fetchUserProfile(userId));
        }

        if (playlistId) {
            dispatch(fetchPlaylist(playlistId)); // Fetch the playlist data to update
        }
    }, [dispatch, userId, playlistId]);

    useEffect(() => {
        if (playlist) {
            setPlaylistVideos(playlist.videos || []); // Set the videos from the playlist
            setThumbnail(playlist.thumbnail || ''); // Set the existing thumbnail
        }
    }, [playlist]);

    // Handle the drag and drop of videos between available and selected videos
    const handleDrag = (e, data, video, listType) => {
        if (listType === 'available') {
            setPlaylistVideos((prev) => [...prev, video]); // Add to selected playlist
        } else {
            setPlaylistVideos(playlistVideos.filter((item) => item._id !== video._id)); // Remove from selected playlist
        }
    };

    // Handle thumbnail image change
    const handleThumbnailChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setThumbnail(URL.createObjectURL(file)); // Create a URL for the image
        }
    };

    // Handle form submission for updating playlist
    const handleSubmit = async (e) => {
        e.preventDefault();
        const updatedPlaylist = {
            title: e.target.title.value,
            description: e.target.description.value,
            // Extract the video IDs only, to match the backend requirements
            videos: playlistVideos.map((video) => video._id), // Only video IDs
            thumbnail: thumbnail, // Include the thumbnail image
        };

        try {
            // Dispatch action to update the playlist
            await dispatch(updatePlaylist({ playlistId, updatedPlaylist }));
            console.log('Playlist updated successfully!');
            navigate(`/playlists/${playlistId}`); // Redirect to playlist details after update
        } catch (err) {
            console.error('Failed to update playlist:', err.response?.data || err);
        }
    };

    if (loading || playlistLoading) return <div>Loading...</div>;
    if (error || playlistError) return <div>Error: {error || playlistError}</div>;

    return (
        <div className="w-full md:max-w-4xl mx-auto p-8">
            <h1 className="text-3xl font-semibold text-center mb-6">Update Playlist</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="title" className="block text-lg font-medium">Playlist Title:</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        required
                        defaultValue={playlist.title}
                        className="w-full p-3 border rounded-lg mt-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-transparent"
                    />
                </div>
                <div>
                    <label htmlFor="description" className="block text-lg font-medium">Playlist Description:</label>
                    <textarea
                        id="description"
                        name="description"
                        required
                        defaultValue={playlist.description}
                        className="w-full p-3 border h-fit rounded-lg mt-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-transparent"
                    />
                </div>

                {/* Thumbnail Input */}
                <div>
                    <label htmlFor="thumbnail" className="block text-lg font-medium">Playlist Thumbnail:</label>
                    <input
                        type="file"
                        id="thumbnail"
                        name="thumbnail"
                        accept="image/*"
                        onChange={handleThumbnailChange}
                        className="w-full p-3 border rounded-lg mt-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-transparent"
                    />
                    {thumbnail && (
                        <div className="mt-4">
                            <img
                                src={thumbnail}
                                alt="Thumbnail Preview"
                                className="w-32 h-32 object-cover rounded-md"
                            />
                        </div>
                    )}
                </div>

                <h2 className="text-2xl font-semibold mt-6">Drag and Drop Videos into Your Playlist</h2>

                <div className="flex flex-col md:flex-row space-x-8 mt-4">
                    <div className="w-1/2">
                        <h3 className="text-xl font-semibold mb-4">Available Videos</h3>
                        <div className="border border-dashed p-4 rounded-lg">
                            {user?.videos?.map((video, index) => (
                                <Draggable key={video?._id} axis="both" defaultPosition={{ x: 0, y: 0 }} position={null}>
                                    <div
                                        className="bg-transparent p-3 rounded-lg shadow-sm mb-3 cursor-pointer hover:bg-green-50 flex items-center"
                                        onDrag={(e, data) => handleDrag(e, data, video, 'available')}
                                    >
                                        <img
                                            src={video.thumbnailUrl}
                                            alt={video.title}
                                            className="w-16 h-16 object-cover rounded-md mr-4"
                                        />
                                        <span className="text-lg">{video?.title?.length > 18 ? video?.title?.slice(0, 18) + "..." : video?.title}</span>
                                    </div>
                                </Draggable>
                            ))}
                        </div>
                    </div>

                    <div className="w-1/2">
                        <h3 className="text-xl font-semibold mb-4">Videos in Playlist</h3>
                        <div className="bg-gray-100 border border-dashed p-4 rounded-lg">
                            {playlistVideos.map((video, index) => (
                                <Draggable key={video._id} axis="both" defaultPosition={{ x: 0, y: 0 }} position={null}>
                                    <div
                                        className="bg-white p-3 rounded-lg shadow-sm mb-3 cursor-pointer hover:bg-green-50 flex items-center"
                                        onDrag={(e, data) => handleDrag(e, data, video, 'playlist')}
                                    >
                                        <img
                                            src={video.thumbnail}
                                            alt={video.title}
                                            className="w-16 h-16 object-cover rounded-md mr-4"
                                        />
                                        <span>{video?.title?.length > 10 ? video?.title?.slice(0, 10) + "..." : video?.title}</span>
                                    </div>
                                </Draggable>
                            ))}
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                >
                    Update Playlist
                </button>
            </form>
        </div>
    );
};

export default UpdatePlaylist;



