import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getFollowedUsersVideos } from "../../redux/authSlice";
import VideoCard from './VideoCard';


const FollowedUsersVideos = () => {
  const dispatch = useDispatch();
  const { followedUsersVideos = [], loading = false, error = null } = useSelector((state) => state?.auth || {});

  const userId = useSelector((state) => state.auth?.user?.user?._id);

  useEffect(() => {
    if (userId) {
      dispatch(getFollowedUsersVideos()); // Fetch videos only if userId exists
    }
  }, [dispatch, userId]); 

  if (error) {
    return <div>Error: {error.message}</div>; // Make sure to access message
  }

  return (
    <div className="flex flex-col items-center gap-y-6 mt-10 px-4">
      <div className="flex items-center justify-between gap-4 w-[80%]">
      <div className="bg-gray-500 h-[1px] w-full ">  </div>
        <h2 className="text-sm text-gray-500 w-[35%] text-center">From Following</h2>
        <div className="bg-gray-500 h-[1px] w-full">  </div>


      </div>

      {loading && <p className="text-center text-gray-500">Loading videos...</p>}
      {error && <p className="text-center text-red-500">Error fetching videos: {error}</p>}
      {!loading && !error && followedUsersVideos?.length === 0 && (
        <p className="text-center">Looks like you haven't followed any creators yet. Start following some to see their videos!</p>

      )}

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
        {followedUsersVideos?.map((video) => (
          <VideoCard key={video._id} video={video} /> 
        ))}
      </div>
    </div>
  );
};

export default FollowedUsersVideos;
