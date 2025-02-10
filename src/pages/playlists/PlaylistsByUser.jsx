import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProfile } from '../../redux/profileSlice';
import { deletePlaylist } from '../../redux/playlistSlice'; // Import delete action
import { useNavigate } from 'react-router-dom';
import UpdatePlaylistForm from '../profile/UpdatePlaylistForm';
import { FaRegTrashAlt } from "react-icons/fa";
import { MdOutlineEdit } from "react-icons/md";
const PlaylistsByUser = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userId = useSelector((state) => state.auth?.user?.user?._id);
  const token = useSelector((state) => state.auth?.token);
  const { user, loading, error } = useSelector((state) => state.profile);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserProfile(userId));
    }
  }, [dispatch, userId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const openModal = (playlist) => {
    setSelectedPlaylist(playlist);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPlaylist(null);
  };

  const handleDeletePlaylist = async (playlistId) => {
    if (window.confirm("Are you sure you want to delete this playlist?")) {
      await dispatch(deletePlaylist(playlistId));
      dispatch(fetchUserProfile(userId)); // Refresh user profile to update playlists
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6"> Playlists</h2>

      {user?.playlists && user.playlists.length > 0 ? (
        <div className="mt-10">
          <div className="grid grid-cols-1 gap-4">
            {user.playlists.map((playlist) => (
              <div key={playlist._id} className="max-w-[550px] border border-gray-400 flex gap-2 items-start p-4 rounded-lg shadow-md">
                <img
                  src={playlist.thumbnailUrl}
                  alt={playlist.name}
                  className="w-[160px] h-[80px] object-cover rounded-md"
                />
                <div>
                  <h3 className="mt-4 text-xl font-semibold">{playlist.name}</h3>
                  <p className="text-gray-200">{playlist.title}</p>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => openModal(playlist)}
                       className="border p-2 rounded-sm"
                    >
                      <MdOutlineEdit />
                    </button>
                    <button
                      onClick={() => handleDeletePlaylist(playlist._id)}
                       className="border p-2 rounded-sm"
                    >
                    <FaRegTrashAlt />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-gray-500">No playlists yet.</p>
      )}

      {/* Modal for updating playlist */}
      {isModalOpen && selectedPlaylist && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-primary p-6 rounded-lg shadow-lg w-full md:max-w-4xl relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-lg font-bold text-gray-600"
            >
              X
            </button>
            <UpdatePlaylistForm 
              playlistId={selectedPlaylist._id} 
              playlist={selectedPlaylist} 
              token={token}
              closeModal={closeModal} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaylistsByUser;

