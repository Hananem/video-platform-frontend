import React from "react";
import LatestVideos from "../components/videos/LatestVideos";  
import FollowedUsersVideos from "../components/videos/FollowedUsersVideos";  
import Categories from "../components/category/Categories"; 

const Home = () => {
  return (
    <div className="h-full flex flex-col">
    
      <Categories />

      
      <div className="flex-grow">
        <LatestVideos />
        <FollowedUsersVideos /> 
      </div>

    </div>
  );
};

export default Home;


