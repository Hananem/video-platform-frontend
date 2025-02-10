import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getSuggestedVideos } from "../../redux/authSlice";
import Moment from 'react-moment';// Assuming you have a DateDisplay component

const SuggestedVideos = () => {
  const dispatch = useDispatch();
  const { suggestedVideos, loading, error } = useSelector((state) => state.auth);
  const userId = useSelector((state) => state.auth?.user?.user?._id); // Getting userId

  useEffect(() => {
    if (userId) {
      dispatch(getSuggestedVideos()); // Fetch suggested videos only if userId exists
    }
  }, [dispatch, userId]); // Dependency on userId to trigger effect when it changes

  return (
    <div className="border-2 border-gray-600 mx-auto flex gap-4 flex-col p-4">
      {/* Playlist Header */}

      {/* Videos List */}
      <div className="">
        {loading && <p className="text-center text-gray-500">Loading videos...</p>}
        {error && (
          <p className="text-center text-red-500">
            Error fetching videos: {error}
          </p>

        )}

<h3>
Suggested Videos


</h3>

        {suggestedVideos?.map((video) => (
          <Link
            key={video._id}
            to={`/videos/${video._id}`} // Navigate to the video details page
            className="block mb-4 hover:shadow-lg mt-2 transition-shadow"
          >
            <div className="flex p-2 hover:shadow-md transition-shadow duration-200 w-[100%] ">
              <div className="relative">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-[160px] h-[100px] object-cover rounded-lg"
                />
                {/* Duration */}
                <div
                  className="absolute top-1 right-1 text-white text-xs px-2 py-1 rounded-md"
                  style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
                >
                  <span>
                    {video.duration
                      ? `${Math.floor(video.duration / 60)}m ${Math.round(
                          video.duration % 60
                        )}s`
                      : "N/A"}
                  </span>
                </div>
              </div>

              {/* Video Info */}
              <div className="ml-4">
                <h3 className="text-lg font-medium">{video.title.length > 20 ? `${video.title.slice(0, 20)}...` : video.title}</h3>
                <div className="flex items-center mt-2">
    <img 
      src={video.user?.profilePhoto?.url} 
      alt={video.user?.username} 
      className="w-6 h-6 rounded-full mr-2 object-cover" 
    />
    <span className="text-sm text-gray-700">{video.user?.username}</span>
  </div>
  <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
              <Moment fromNow>{video?.createdAt}</Moment>
                <span>{video.views} views</span>
              </div>
                <div className="text-xs text-gray-400 mt-1"></div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SuggestedVideos;
