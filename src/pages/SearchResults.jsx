import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { globalSearch } from '../redux/videoSlice';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

const SearchResults = () => {
    const navigate = useNavigate(); // Initialize useNavigate
  
  const dispatch = useDispatch();
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const query = queryParams.get('query');

  const { results, loading, error } = useSelector((state) => state.videos);
  console.log(results);

  useEffect(() => {
    if (query) {
      dispatch(globalSearch(query));
    }
  }, [dispatch, query]);

  if (!query) {
    return <p className="text-center mt-4">Please enter a search query.</p>;
  }

  return (
    <div className="search-results">
      <h2 className="text-2xl font-bold mb-4">Search Results for "{query}"</h2>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="results">
        <h3 className="text-xl font-bold">Users</h3>
        {results?.users?.length > 0 ? (
          results?.users?.map((user) => (
            <div key={user?._id} className="mt-4 p-4 rounded mb-2">
              <img
                src={user?.profilePhoto.url}
                alt={user?.username}
                className="w-12 h-12 rounded-full inline-block mr-4"
              />
              <div className="inline-block align-middle">
                <p className="font-semibold">{user?.username}</p>
              </div>
            </div>
          ))
        ) : (
          <p>No users found.</p>
        )}

        <h3 className="text-xl font-bold mt-4">Videos</h3>
        {results?.videos?.length > 0 ? (
          results?.videos?.map((video) => (
            <div key={video._id} className="mt-4 w-full md:w-[60%] border border-gray-400 flex flex-col  items-center md:flex-row p-4 rounded-lg shadow-md">
              <div className="w-full h-[200px] md:w-[230px] md:h-[130px] relative">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover rounded-md "
                />
                <div className="absolute top-2 right-2 text-white text-xs px-2 py-1 rounded-md"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
                >
                  <span>
                    {video.duration
                      ? `${Math.floor(video.duration / 60)}m ${Math.round(video.duration % 60)}s`
                      : 'N/A'}
                  </span>
                </div>
              </div>
              <div className="ml-4">
                <h3 className="mt-4 text-xl font-semibold"
                  onClick={() => navigate(`/videos/${video._id}`)} 
                >{video.title}</h3>
                <div className="flex items-center gap-3 mt-4"
                  onClick={() => navigate(`/profile/${video.user._id}`)}
                >
                  <img
                    src={video.user?.profilePhoto?.url || "/default-avatar.png"} // Default image fallback
                    alt={video.user?.username || "User"}
                    className="w-10 h-10 rounded-full object-cover border border-gray-300"
                  />
                  <span className="text-gray-700 font-medium">{video.user?.username || "Unknown User"}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No videos found.</p>
        )}

        <h3 className="text-xl font-bold mt-4">Playlists</h3>
        {results?.playlists?.length > 0 ? (
          results?.playlists?.map((playlist) => (
            <div key={playlist._id} className="mt-4 w-full md:w-[60%] border border-gray-400 flex flex-col  items-center md:flex-row p-4 rounded-lg shadow-md">
              <div className="w-full h-[200px] md:w-[230px] md:h-[130px] relative">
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
                <img
                  src={playlist.thumbnailUrl}
                  alt={playlist.title}
                  className="w-full h-full object-cover rounded-md "
                />
              </div>
              <div className="ml-4">
                <h3 className="mt-4 text-xl font-semibold"
                  onClick={() => navigate(`/playlists/${playlist._id}`)} 
                >{playlist.title}</h3>
                <div className="flex items-center gap-3 mt-4"
                  onClick={() => navigate(`/profile/${playlist.user._id}`)}
                >
                  <img
                    src={playlist.user?.profilePhoto?.url || "/default-avatar.png"} // Default image fallback
                    alt={playlist.user?.username || "User"}
                    className="w-10 h-10 rounded-full object-cover border border-gray-300"
                  />
                  <span className="text-gray-700 font-medium">{playlist.user?.username || "Unknown User"}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No playlists found.</p>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
