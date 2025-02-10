import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllVideos } from "../../redux/videoSlice";
import VideoCard from './VideoCard';

const LatestVideos = () => {
  const dispatch = useDispatch();
  const { videos, loading, error } = useSelector((state) => state.videos);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [videosPerPage, setVideosPerPage] = useState(4);

  useEffect(() => {
    dispatch(getAllVideos());
  }, [dispatch]);

  // Ensure videos is always an array and handle empty state
  const latestVideos = Array.isArray(videos) && videos.length > 0 ? videos.slice(-10).reverse() : [];

  return (
    <div className="">
      <div className="flex flex-col items-center gap-y-6 mt-10 px-4">
        <div className="flex items-center justify-between gap-4 w-[80%]">
          <div className="bg-gray-500 h-[1px] w-full"></div>
          <h2 className="text-sm text-gray-500 w-[35%] text-center"> Latest Videos</h2>
          <div className="bg-gray-500 h-[1px] w-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
          {latestVideos?.map((video) => (
            <VideoCard key={video?._id} video={video} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestVideos;
