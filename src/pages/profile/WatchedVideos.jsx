import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProfile } from '../../redux/profileSlice'; // Adjust the path as needed

const WatchedVideos = () => {

  const dispatch = useDispatch();

  // Extract user ID from auth state
  const userId = useSelector((state) => state.auth?.user?.user?._id);

  // Extract user, loading, and error from profile slice
  const { user, loading, error } = useSelector((state) => state.profile);
  console.log(user?.watchedVideos);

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
      <h2 className="text-2xl font-bold mb-6">Watched Videos</h2>

      {user?.watchedVideos?.length > 0 ? (
        <div className="mt-10 text-white">
          <div className="">
            {user.watchedVideos.map((item) => {
              // Check if the video exists and only display the video if valid
              if (!item?.video) return null;

              return (
                <div key={item?._id} className="p-4 border-b border-gray-600">
                  <img
                    src={item?.video?.thumbnailUrl}
                    alt={item?.video?.title}
                    className="w-32 h-20 rounded-md"
                  />
                  <h3 className="font-bold">{item?.video?.title}</h3>
                  <p className="text-gray-300">{item?.video?.description}</p>

                  {/* Format lastWatchedAt */}
                  <p className="text-sm text-gray-400">
                    Last watched: {new Date(item?.lastWatchedAt).toLocaleString()}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="text-gray-500">No watched videos yet.</p>
      )}
    </div>
  );
};

export default WatchedVideos;
