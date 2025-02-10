import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchVideosByUser, deleteVideo } from '../../redux/videoSlice';
import { FaRegTrashAlt } from "react-icons/fa";
import { MdOutlineEdit } from "react-icons/md";


const VideosByUser = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const userId = useSelector((state) => state.auth?.user?.user?._id);
  const { videosByUser, loading, error } = useSelector((state) => state.videos);

  useEffect(() => {
    if (userId) {
      dispatch(fetchVideosByUser(userId));
    }
  }, [dispatch, userId]);

  const handleDelete = (videoId) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      dispatch(deleteVideo(videoId))
        .unwrap()
        .then(() => {
          dispatch(fetchVideosByUser(userId)); 
        })
        .catch((err) => console.error(err));
    }
  };

  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className=" mx-auto mb-20 px-4 py-6">
      <h2 className="text-2xl font-semibold mb-4">Videos</h2>
      <div className="grid grid-cols-1 justify-center gap-6  ">
        {videosByUser.length > 0 ? (
          videosByUser.map((video) => (
            <div key={video._id} className=" max-w-[550px] p-4 border border-white flex flex-col  items-center md:flex-row rounded-lg shadow-lg ">
                <div key={video._id} className="w-full h-[200px] md:w-[37%] md:h-[130px] relative">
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
            
              <div className="p-4 w-[60%]">
                <h3 className="text-xl font-semibold text-gray-800 truncate">{video?.title?.length > 30 ? video?.title?.slice(0, 30) + "..." : video?.title}</h3>
                <p className="text-xl font-semibold text-gray-800 truncate">{video?.descriotion?.length > 30 ? video?.description?.slice(0, 30) + "..." : video?.description}</p>
               
                <div className="mt-4 flex justify-between items-center">
                  <button
                    onClick={() => navigate(`/update-video/${video._id}`)}
                     className="border p-2 rounded-sm"
                  >
                                        <MdOutlineEdit />

                  </button>
                  <button
                    onClick={() => handleDelete(video._id)}
                    className="border p-2 rounded-sm"
                  >
                     <FaRegTrashAlt />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">No videos found</p>
        )}
      </div>
    </div>
  );
};

export default VideosByUser;
