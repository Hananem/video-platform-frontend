import React from 'react';
import { Link } from 'react-router-dom';
import Moment from 'react-moment';

const VideoCard = ({ video }) => {
  return (
    <div className="bg-deepPurple w-full rounded-md overflow-hidden shadow-md">
      {video?.thumbnailUrl && (
        <Link to={`/videos/${video?._id}`}>
          <div className="relative">
            <img
              src={video?.thumbnailUrl}
              alt="Video Thumbnail"
              className="w-full h-48 object-cover"
            />
            {video?.user?.profilePhoto?.url && (
              <div className="absolute bottom-0 left-[73%] transform -translate-x-1/3 translate-y-1/2">
                <Link to={`/profile/${video?.user?._id}`}>
                  <img
                    src={video?.user?.profilePhoto?.url}
                    alt={video?.user?.username}
                    className="w-14 h-14 rounded-full cursor-pointer"
                  />
                </Link>
              </div>
            )}
            <div
              className="absolute top-2 right-2 text-white text-xs px-2 py-1 rounded-md"
              style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
            >
              <span>
                {video?.duration
                  ? `${Math.floor(video?.duration / 60)}m ${Math.round(
                      video?.duration % 60
                    )}s`
                  : 'N/A'}
              </span>
            </div>
          </div>
        </Link>
      )}
      <div className="p-4">
        <Link to={`/profile/${video?.user?._id}`}>
          <p className="text-sm text-gray-500 cursor-pointer hover:underline">{video?.user?.username}</p>
        </Link>
        <Link to={`/videos/${video?._id}`}>
          <h2 className="text-lg font-semibold">
            {video?.title.length > 40 ? `${video?.title.slice(0, 40)}...` : video?.title}
          </h2>
        </Link>
        <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
          <Moment fromNow>{video?.createdAt}</Moment>
          <span>{video?.views} views</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;

