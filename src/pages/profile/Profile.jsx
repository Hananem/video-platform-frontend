import React, { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUserProfile, uploadProfilePhoto, uploadBackgroundImage } from '../../redux/profileSlice';
import { useParams, Link } from 'react-router-dom';
import { Camera } from 'phosphor-react';
import FollowButton from '../../components/button/FollowButton';
 // Import the PlaylistModal component
import { RiPlayList2Line } from "react-icons/ri";
import { socket } from '../../socket';
import { CiVideoOn } from "react-icons/ci";
import Moment from 'react-moment';


const Profile = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { user, error } = useSelector((state) => state.profile);
  const [activeTab, setActiveTab] = useState('videos'); 
  const fileInputRef = useRef(null); 
  const backgroundInputRef = useRef(null); 

  // Extract user ID from auth state
  const userId = useSelector((state) => state.auth?.user?.user?._id);
  const [onlineUsers, setOnlineUsers] = useState({});
  useEffect(() => {
    if (id) {
      dispatch(fetchUserProfile(id));
    }

    // Socket listener setup
    if (socket) {
      socket.on('userOnline', (data) => {
        setOnlineUsers((prev) => ({
          ...prev,
          [data.userId]: data.status,
        }));
      });
    }

    // Cleanup socket listener on component unmount
    return () => {
      if (socket) {
        socket.off('userOnline');
      }
    };
  }, [dispatch, id]);

  const handleProfilePhotoClick = () => {
    fileInputRef.current.click(); // Trigger profile photo file input
  };

  const handleBackgroundImageClick = () => {
    backgroundInputRef.current.click(); // Trigger background image file input
  };

  const handleProfilePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('profilePhoto', file);

      dispatch(uploadProfilePhoto(formData))
        .unwrap()
        .then(() => {
          console.log('Profile photo uploaded successfully.');
        })
        .catch((err) => {
          console.error('Error uploading profile photo:', err);
        });
    }
  };

  const handleBackgroundImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('backgroundImage', file);

      dispatch(uploadBackgroundImage(formData))
        .unwrap()
        .then(() => {
          console.log('Background image uploaded successfully.');
        })
        .catch((err) => {
          console.error('Error uploading background image:', err);
        });
    }
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab); // Change active tab when clicked
  };

 

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
  {user ? (
    <div>
      {/* Background Image */}
      <div className="relative h-40 md:h-64">
        <img
          src={user.backgroundImage?.url}
          alt="Background"
          className="w-full h-full object-fit"
        />
        {userId === id && (
          <div
            className="absolute top-4 right-4 bg-deepPurple p-2 rounded-full shadow cursor-pointer"
            onClick={handleBackgroundImageClick}
          >
            <Camera size={32} />
          </div>
        )}
        {/* Profile Photo */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
          <div className="relative">
            <img
              src={user.profilePhoto?.url}
              alt={`${user.username}'s profile`}
              className="w-20 h-20 md:w-32 md:h-32 object-fit rounded-full border-4 border-primary shadow-md"
            />
            {user.isOnline && (
              <span className="absolute top-0 right-3 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
            )}
            {userId === id && (
              <div
                className="absolute bottom-0 right-0 bg-deepPurple p-1 rounded-full shadow cursor-pointer"
                onClick={handleProfilePhotoClick}
              >
                <Camera className="w-18 h-18 md:w-6 md:h-6" />
              </div>
            )}
            {/* Hidden file input for profile photo */}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleProfilePhotoChange}
              style={{ display: 'none' }}
            />
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="text-center mt-20">
        <h1 className="text-2xl font-bold">{user.username}</h1>
        <p>{user.bio || 'No bio available.'}</p>
      </div>

      {/* Followers and Following */}
      <div className="mt-8 flex justify-center space-x-10">
        <div className="text-center">
          <p className="text-lg font-bold">{user.followers?.length || 0}</p>
          <p>Followers</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold">{user.following?.length || 0}</p>
          <p>Following</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold">{user.videos?.length || 0}</p>
          <p>Videos</p>
        </div>
      </div>

      {/* Follow Button */}
      {userId && userId !== id && (
        <div className="flex justify-center mt-4">
          <FollowButton targetUserId={id} user={user} />
        </div>
      )}

      {/* Tabs for Videos and Playlists */}
      <div className="mt-10 flex justify-center space-x-8">
        <button
          className={`px-4 py-2 text-lg font-semibold ${activeTab === 'videos' ? 'border-b-2 border-white' : ''}`}
          onClick={() => handleTabClick('videos')}
        >
          Videos
        </button>
        <button
          className={`px-4 py-2 text-lg font-semibold ${activeTab === 'playlists' ? 'border-b-2 border-white' : ''}`}
          onClick={() => handleTabClick('playlists')}
        >
          Playlists
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'videos' && (
        <div className="mt-10">
          {user.videos?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
              {user.videos.map((video) => (
                <div key={video._id} className="p-4 rounded-lg shadow-md">
                  {video.thumbnailUrl && (
                    <Link to={`/videos/${video._id}`}>
                      <div className="relative">
                        <img src={video.thumbnailUrl} alt="Video Thumbnail" className="w-full h-48 object-cover" />
                        <div className="absolute top-2 right-2 text-white text-xs px-2 py-1 rounded-md" style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}>
                          <span>{video.duration ? `${Math.floor(video.duration / 60)}m ${Math.round(video.duration % 60)}s` : 'N/A'}</span>
                        </div>
                      </div>
                    </Link>
                  )}
                  <Link to={`/videos/${video._id}`} className="mt-4 text-xl font-semibold">{video.title}</Link>
                  <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
                    <Moment fromNow>{video?.createdAt}</Moment>
                    <span>{video.views} views</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center opacity-20 mt-16">
              <CiVideoOn size={50} />
              <p className="text-md mt-8">No videos to display.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'playlists' && (
        <div className="mt-10">
          {user.playlists?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
              {user.playlists.map((playlist) => (
                <div key={playlist._id} className="rounded-lg shadow-lg p-4">
                  <img src={playlist.thumbnailUrl} alt={playlist.title} className="playlist-thumbnail w-full h-32 object-cover mb-4 rounded" />
                  <div className="absolute top-2 right-2 p-2 bg-black bg-opacity-70 text-white text-sm flex items-center gap-x-2">
                    {playlist?.videos?.length} <RiPlayList2Line />
                  </div>
                  <Link to={`/playlist/${playlist._id}`}>
                    <h3 className="text-xl font-semibold mt-2">{playlist.title}</h3>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center opacity-20 mt-16">
              <RiPlayList2Line size={50} />
              <p className="text-md mt-8">No Playlists to display.</p>
            </div>
          )}
        </div>
      )}

      {/* Hidden file input for background image */}
      <input type="file" accept="image/*" ref={backgroundInputRef} onChange={handleBackgroundImageChange} style={{ display: 'none' }} />
    </div>
  ) : (
    <div className="flex items-center justify-center min-h-screen">
      <p>No profile data available.</p>
    </div>
  )}
</div>

  );
};

export default Profile;
