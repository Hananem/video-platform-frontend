import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { getPlaylistById } from "../../redux/playlistSlice";
import Moment from 'react-moment';// Assuming you have a DateDisplay component
import { CiCalendarDate } from "react-icons/ci";

const Playlist = () => {
  const { playlistId } = useParams(); // Extract playlistId from route params
  const dispatch = useDispatch();

  const { selectedPlaylist = null, loading, error } = useSelector(
    (state) => state.playlist
  );

  useEffect(() => {
    dispatch(getPlaylistById(playlistId)); // Dispatch the action to fetch the playlist by ID
  }, [dispatch, playlistId]);

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  return (
    <div className="p-4 max-w-[90%] mx-auto min-h-screen">
      {selectedPlaylist ? (
        <div className="border border-white border-2 mx-auto flex flex-col gap-4 ">
          {/* Playlist Header */}
          <div className=" rounded-lg p-2 shadow-md overflow-hidden">
            <img
              src={selectedPlaylist?.thumbnailUrl}
              alt={selectedPlaylist?.title}
              className="w-full h-64 object-fit"
            />
            <div className="p-4">
              <h1 className="text-2xl font-bold ">
                {selectedPlaylist?.title}
              </h1>
              <p className=" mt-2">{selectedPlaylist.description}</p>
              <span className="flex items-center gap-x-2 mt-6 text-gray-500"> <CiCalendarDate /> <p> <Moment format="YYYY-MM-DD ">{selectedPlaylist?.createdAt}</Moment></p>  </span>

           
              <div className="flex items-center gap-2 mt-8">
              <img
                                  src={selectedPlaylist?.user?.profilePhoto.url}
                                  alt={selectedPlaylist?.user?.username}
                                  className="w-8 h-8 object-cover rounded-full"
                                />
          <div>
          <p className="text-sm font-semibold "> {selectedPlaylist?.user?.username}</p>

<p className="text-sm text-gray-600">{selectedPlaylist?.user?.followers?.length} Followers</p>
          </div>
       
              

        </div>
                   
            </div>
          </div>

          {/* Videos List */}
          <div className="">
            {selectedPlaylist?.videos?.map((video) => (
              <Link
              key={video._id}
              to={`/videos/${video?._id}`} // Navigate to the video details page
              className="block"
            >
              <div className="flex p-2  hover:shadow-lg transition-shadow">
                <div className="relative w-[18%] ">
                  <img
                    src={video?.thumbnailUrl}
                    alt={video?.title}
                    className="w-full h-[88px] object-cover rounded-lg"
                  />
                  {/* Duration */}
                  <div
                    className="absolute top-1 right-1 text-white text-xs px-2 py-1 rounded-md"
                    style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
                  >
                    <span>
                      {video.duration
                        ? `${Math.floor(video?.duration / 60)}m ${Math.round(
                            video.duration % 60
                          )}s`
                        : "N/A"}
                    </span>
                  </div>
                </div>

                <div className="ml-4 w-[60%]">
                  <h3 className="text-lg font-medium ">
                  {video?.title?.length > 30 ? video?.title?.slice(0, 30) + "..." : video?.title}
                  </h3>
                  <p className="text-sm mt-2 text-gray-600">{video?.views} views</p>
                </div>
              </div>
            </Link>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500">No playlist found.</p>
      )}
    </div>
  );
};

export default Playlist;
