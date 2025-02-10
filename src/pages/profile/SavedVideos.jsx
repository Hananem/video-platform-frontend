import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProfile } from '../../redux/profileSlice'; // Adjust the path as needed
import {  useNavigate } from 'react-router-dom';


const SavedVideos = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate(); 
  // Extract user ID from auth state
  const userId = useSelector((state) => state.auth?.user?.user?._id);

  // Extract user, loading, and error from profile slice
  const { user, loading, error } = useSelector((state) => state.profile);
console.log(user)
  // Fetch user profile if userId exists
  useEffect(() => {
    if (userId) {
      dispatch(fetchUserProfile(userId));
    }
  }, [dispatch, userId]);

  // Show loading or error messages if applicable
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6">Saved Videos</h2>

      {user?.savedVideos && user.savedVideos.length > 0 && (
        <div className="mt-10">
          <div className="grid grid-cols-1 justify-center gap-4 ">
            {user.savedVideos.map((video) => (
              <div key={video._id} className="w-full md:w-[60%] border border-gray-400 flex flex-col  items-center md:flex-row p-4 rounded-lg shadow-md">
            <div key={video._id} className="w-full h-[200px] md:w-[230px] md:h-[130px] relative">
              <img
                src={video.thumbnailUrl}
                alt={video.title}
                className="w-full h-full object-cover rounded-md "
              />

<div className="absolute top-2 right-2  text-white text-xs px-2 py-1 rounded-md"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
                  >
                    <span>
                      {video.duration
                        ? `${Math.floor(video.duration / 60)}m ${Math.round(video.duration % 60)}s`
                        : 'N/A'}
                    </span>
                  </div>
                </div>
                 <div className="ml-4">
               
                <h3 className="mt-4 text-xl font-semibold"
                onClick={() => navigate(`/videos/${video._id}`)} 
                >{video.title}</h3>
                <div className="flex items-center gap-3 mt-4"
                onClick={() => navigate(`/profile/${video.user._id}`)}
                >
              <img
                src={video.user?.profilePhoto?.url || "/default-avatar.png"} // Default image fallback
                alt={video.user?.username || "User"}
                className="w-10 h-10 rounded-full object-cover border border-gray-300"
              />
              <span className="text-gray-700 font-medium">{video.user?.username || "Unknown User"}</span>
            </div>
              </div>
               
              </div>
            ))}
          </div>
        </div>
      )}

      {!user?.savedVideos?.length && (
        <p className="text-gray-500">No saved videos yet.</p>
      )}
    </div>
  );
};

export default SavedVideos;
