import React, { useState } from 'react';
import UploadVideo from './videos/UploadVideo';  
import CreatePlaylist from './playlists/CreatePlaylist';  

const Upload = () => {
  const [activeTab, setActiveTab] = useState('video');  

  return (
    <div className="p-6 rounded-lg mt-10">
      <h2 className="text-3xl font-semibold text-center mb-6 text-white">Upload</h2>

      {/* Tabs Navigation */}
      <div className="flex justify-center space-x-4 mb-6">
        <button
          className={`px-6 py-2 text-white font-semibold ${activeTab === 'video' ? 'border-b-2 border-white' : ''}`}
          onClick={() => setActiveTab('video')}
        >
          Video
        </button>
        <button
          className={`px-6 py-2 text-white font-semibold ${activeTab === 'playlist' ? 'border-b-2 border-white' : ''}`}
          onClick={() => setActiveTab('playlist')}
        >
          Playlist
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'video' && <UploadVideo />}
      {activeTab === 'playlist' && <CreatePlaylist />}
    </div>
  );
};

export default Upload;

