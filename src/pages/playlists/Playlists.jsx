import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPlaylists } from '../../redux/playlistSlice'; // Import your async thunk
import { Link } from 'react-router-dom';
import { RiPlayList2Line } from "react-icons/ri";
const Playlists = () => {
  const dispatch = useDispatch();

  // Access Redux state
  const { playlists, loading, error } = useSelector((state) => state.playlist);
console.log(playlists)
  // Fetch playlists on component mount
  useEffect(() => {
    dispatch(fetchPlaylists());
  }, [dispatch]);

  if (loading) {
    return <div>Loading playlists...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="playlists-container">
      <h1>All Playlists</h1>
      {playlists.length === 0 ? (
        <p>No playlists available.</p>
      ) : (
        <div className="playlists-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-4">
          {playlists.map((playlist) => (
            <div key={playlist._id} className="rounded-lg shadow-lg ">
              {/* Trapezium div on top of the card */}
              <div
                className="trapezium-div w-[90%] mx-auto"
                style={{
                  height: '2px', // Set the height to a smaller value for a shorter trapezium
                  clipPath: 'polygon(0 0, 100% 0, 90% 100%, 10% 100%)', // Trapezium shape
                  backgroundColor: '#ffff', // Color of the trapezium
                }}
              ></div>
                    <div
                className="trapezium-div mt-1 w-[80%] mx-auto"
                style={{
                  height: '2px', // Set the height to a smaller value for a shorter trapezium
                  clipPath: 'polygon(0 0, 100% 0, 90% 100%, 10% 100%)', // Trapezium shape
                  backgroundColor: '#ffff', // Color of the trapezium
                }}
              ></div>

              {/* Content of the card */}
              <div className="p-2">
              <div className="relative h-32">
                <img
                  src={playlist.thumbnailUrl}
                  alt={playlist.title}
                  className="playlist-thumbnail w-full h-full object-cover mb-4 rounded"
                />
                   <div className="absolute top-2 right-2 p-2"
                   style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}>
            <span className="text-sm text-white flex items-center gap-x-2">{playlist.videoCount}<RiPlayList2Line /></span>
                
            </div>
            </div>
              
                <div >
                  <Link to={`/playlist/${playlist._id}`} >
                  <h3 className="text-xl font-semibold">{playlist.title}</h3>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Playlists;

