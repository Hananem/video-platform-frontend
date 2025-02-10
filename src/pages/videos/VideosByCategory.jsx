import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchVideosByCategory } from '../../redux/videoSlice'; 
import { Link } from 'react-router-dom';
import Moment from 'react-moment';

const VideosByCategory = () => {
  const { categoryId } = useParams();
  const dispatch = useDispatch();
  const { videosbycategory, loading, error } = useSelector((state) => state.videos);

  useEffect(() => {
  
    dispatch(fetchVideosByCategory(categoryId));
  }, [dispatch, categoryId]);

  return (
    <div className="videos-by-category container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Videos</h2>

      {/* Loading state */}
      {loading && <p>Loading videos...</p>}

      {/* Error state */}
      {error && <p className="text-red-500">{error.message || error.toString()}</p>}

      {/* Displaying the videos or no content message */}
      <div className="video-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {videosbycategory && videosbycategory.length > 0 ? (
          videosbycategory.map((video) => (
            <div key={video._id} className="bg-deepPurple rounded-md overflow-hidden shadow-md ">
         {/* Thumbnail */}
         {video?.thumbnailUrl && (
           <Link to={`/videos/${video._id}`}>
             <div className="relative">
               <img
                 src={video?.thumbnailUrl}
                 alt="Video Thumbnail"
                 className="w-full h-48 object-cover"
               />

               {/* Profile Photo */}
               <div className="absolute bottom-0 left-[73%] transform -translate-x-1/3 translate-y-1/2">
                 <img
                   src={video?.user?.profilePhoto?.url}
                   alt={video?.user?.username}
                   className="w-14 h-14 rounded-full "
                 />
               </div>

               <div className="absolute top-2 right-2  text-white text-xs px-2 py-1 rounded-md"
               style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
               >
                 <span>
                   {video?.duration
                     ? `${Math.floor(video.duration / 60)}m ${Math.round(video?.duration % 60)}s`
                     : 'N/A'}
                 </span>
               </div>
             </div>
           </Link>
         )}

         {/* Video Details */}
         <div className="p-4  ">
          <p>{video?.user?.username}</p>

           <Link to={`/videos/${video?._id}`}>
             <h2 className="text-lg font-semibold ">{video.title}</h2>
           </Link>
           {/* Metadata: Duration and Views */}
           <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
           <Moment fromNow>{video?.createdAt}</Moment>
             <span>{video?.views} views</span>
           </div>
         </div>
       </div>
          ))
        ) : (
          !loading && !error && <p>No videos found for this category.</p> 
        )}
      </div>
    </div>
  );
};

export default VideosByCategory;
