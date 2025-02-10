import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Moment from 'react-moment';

const VideosByTag = () => {
  const { tagName } = useParams(); 
  const dispatch = useDispatch();
  const { videosbytag, loading, error } = useSelector((state) => state.videos);
  useEffect(() => {

  }, [dispatch, tagName]);

  if (loading === 'pending') return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Videos tagged with: {tagName}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-4">
        {videosbytag.map((video) => (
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
        ))}
      </div>
    </div>
  );
};

export default VideosByTag
