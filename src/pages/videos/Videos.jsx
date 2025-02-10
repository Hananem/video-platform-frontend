import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllVideos } from '../../redux/videoSlice';
import  Categories from "../../components/category/Categories"
import VideoCard from '../../components/videos/VideoCard';


const Videos = () => {
  const dispatch = useDispatch();
  const { videos, loading, error } = useSelector((state) => state.videos);

  useEffect(() => {
    dispatch(getAllVideos());
  }, [dispatch]);

  return (
    <div className=" mx-auto px-4 py-6">
      <Categories />
      <h1 className="text-2xl font-bold mb-6">All Videos</h1>

      {/* Loading  */}
      {loading && <p className="text-center text-lg font-semibold text-gray-700">Loading...</p>}

      {/* Video List */}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {videos?.map((video) => (
          <VideoCard key={video._id} video={video} /> 
        ))}
      </div>
    </div>
  );
};

export default Videos;
