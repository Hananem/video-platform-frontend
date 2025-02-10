import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { setupSocket } from './socket';
import Sidebar from './components/common/Sidebar'; // Adjust the path to your Sidebar component
import Navbar from './components/common/Navbar'; // Adjust the path to your Navbar component
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Home from './pages/Home';
import Profile from './pages/profile/Profile';
import Videos from './pages/videos/Videos';
import UploadVideo from './pages/videos/UploadVideo';
import UpdateVideo from './pages/videos/UpdateVideo';
import VideoDetails from './pages/videos/VideoDetails';
import VideosByCategory from "./pages/videos/VideosByCategory";
import CreateCategory from "./pages/category/CreateCategory";

import SearchResults from "./pages/SearchResults";
import VideosByUser from './pages/videos/VideosByUser';
import UpdateProfile from './pages/profile/UpdateProfile';
import Followers from './pages/profile/Followers';
import Following from './pages/profile/Following';
import SavedVideos from './pages/profile/SavedVideos';
import Library from './pages/profile/Library';
import WatchedVideos from './pages/profile/WatchedVideos';
import VideosByTag from './pages/videos/VideosByTag'; 
import CreatePlaylist from './pages/playlists/CreatePlaylist';
import Playlist from './pages/playlists/Playlist';
import Playlists from './pages/playlists/Playlists';
import BottomNav from "./components/common/BottomNav"
import Upload from "./pages/Upload"
import Notifications from './pages/Notofications';
import NotFound from "./pages/NotFound";
const App = () => {
  const user = useSelector((state) => state?.auth?.user?.user); 
  console.log(user)// Assuming user state is under auth
  const { sidebarExpanded } = useSelector((state) => state.ui);
  useEffect(() => {
    if (user && user._id) {
        console.log('Setting up socket with user ID:', user._id);
        setupSocket(user._id);
    } else {
        console.log('User not available yet');
    }
}, [user?._id]);

  return (
  <div className="w-full md:flex h-auto">
  {/* Sidebar */}

    <Sidebar />
  

  {/* Main Layout */}
  <div
  className={`flex-1 transition-all ${
    sidebarExpanded ? "md:ml-64" : "md:ml-16"
  }`}
>
    {/* Navbar */}
    <Navbar />
    <BottomNav />
    {/* Page Content */}
    <main className=' mb-[4rem] px-[2%] md:ml-8   '>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/profile/:id/edit" element={<UpdateProfile />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/upload-video" element={<UploadVideo />} />
        <Route path="/create-playlist" element={<CreatePlaylist />} />
        <Route path="/playlist/:playlistId" element={<Playlist />} />
        <Route path="/playlists" element={<Playlists />} />
        <Route path="/update-video/:videoId" element={<UpdateVideo />} />
        <Route path="/videos/:id" element={<VideoDetails />} />
        <Route path="/user/:userId/videos" element={<VideosByUser />} />
        <Route path="/category/:categoryId" element={<VideosByCategory />} />
        <Route path="/create-category" element={<CreateCategory />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="followers" element={<Followers />} />
        <Route path="following" element={<Following />} />
        <Route path="saved-videos" element={<SavedVideos />} />
        <Route path="library" element={<Library />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="watched-videos" element={<WatchedVideos />} />
        <Route path="/videos/tag/:tagName" element={<VideosByTag />} />
        {/* Catch-all route for 404 Not Found */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </main>
  </div>
</div>


   
  );
};

export default App;

