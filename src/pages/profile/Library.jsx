import React from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import SavedVideos from "./SavedVideos";
import WatchedVideos from "./WatchedVideos";
import VideosByUser from "../videos/VideosByUser";
import PlaylistsByUser from "../playlists/PlaylistsByUser";
import { FaRegBookmark, FaRegEye } from "react-icons/fa";
import { IoVideocam } from "react-icons/io5";
import { MdOutlinePlaylistPlay } from "react-icons/md";
import { FaHistory } from "react-icons/fa";


const Library = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "saved";

  // Get user from Redux state
  const { user } = useSelector((state) => state.auth);

  const handleTabChange = (tab) => {
    setSearchParams({ tab });
  };

  // If user is NOT logged in, show message instead of tabs
  if (!user) {
    return (
      <div className="p-4 text-center text-gray-400 text-lg flex flex-col items-center justify-center mt-16 text-md">
        <FaHistory size={35} />
        <p className="mt-4">
        You have to log in to see your activity.
         
        </p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex justify-center justify-between w-[80%] mx-auto mb-4 border-b">
        <button
          className={`px-4 py-2 border-b-2 ${
            activeTab === "saved" ? "border-[#e61244] text-[#e61244]" : "border-transparent text-gray-600"
          }`}
          onClick={() => handleTabChange("saved")}
        >
          <div className="flex items-center">
            <FaRegBookmark className="mr-2 md:hidden" size={24} />
            <span className="hidden md:inline">Saved Videos</span>
          </div>
        </button>

        <button
          className={`px-4 py-2 border-b-2 ${
            activeTab === "watched" ? "border-[#e61244] text-[#e61244]" : "border-transparent text-gray-600"
          }`}
          onClick={() => handleTabChange("watched")}
        >
          <div className="flex items-center">
            <FaRegEye className="mr-2 md:hidden" size={24} />
            <span className="hidden md:inline">Watched Videos</span>
          </div>
        </button>

        <button
          className={`px-4 py-2 border-b-2 ${
            activeTab === "updateVideo" ? "border-[#e61244] text-[#e61244]" : "border-transparent text-gray-600"
          }`}
          onClick={() => handleTabChange("updateVideo")}
        >
          <div className="flex items-center">
            <IoVideocam className="mr-2 md:hidden" size={24} />
            <span className="hidden md:inline">Update Video</span>
          </div>
        </button>

        <button
          className={`px-4 py-2 border-b-2 ${
            activeTab === "updatePlaylist" ? "border-[#e61244] text-[#e61244]" : "border-transparent text-gray-600"
          }`}
          onClick={() => handleTabChange("updatePlaylist")}
        >
          <div className="flex items-center">
            <MdOutlinePlaylistPlay className="mr-2 md:hidden" size={24} />
            <span className="hidden md:inline">Update Playlist</span>
          </div>
        </button>
      </div>

      <div className="p-4 rounded shadow-md">
        {activeTab === "saved" && <SavedVideos />}
        {activeTab === "watched" && <WatchedVideos />}
        {activeTab === "updateVideo" && <VideosByUser />}
        {activeTab === "updatePlaylist" && <PlaylistsByUser />}
      </div>
    </div>
  );
};

export default Library;


