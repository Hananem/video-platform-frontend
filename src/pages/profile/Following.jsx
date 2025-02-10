import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProfile } from '../../redux/profileSlice';
import { Link } from 'react-router-dom';
import { GoPeople } from "react-icons/go";

const Following = () => {
  const dispatch = useDispatch();

  const userId = useSelector((state) => state.auth?.user?.user?._id);

  const { user, loading, error } = useSelector((state) => state.profile);

  const [activeTab, setActiveTab] = useState('following'); // State to handle active tab

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserProfile(userId));
    }
  }, [dispatch, userId]);

 

  return (
    <div className="p-4">
      {/* Tabs */}
      <div className="flex justify-center space-x-4 mb-6">
        <button
          className={`text-lg font-semibold ${activeTab === 'following' ? 'border-b-2 border-white' : ''}`}
          onClick={() => setActiveTab('following')}
        >
          Following
        </button>
        <button
          className={`text-lg font-semibold ${activeTab === 'followers' ? 'border-b-2 border-white' : ''}`}
          onClick={() => setActiveTab('followers')}
        >
          Followers
        </button>
      </div>

      {/* Following Tab */}
      {activeTab === 'following' && (
        <div>
          <h2 className="text-2xl font-semibold mb-6">Following</h2>
          <div className="">
            {user?.following?.length > 0 ? (
              user.following.map((followingUser) => (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                <div
                  key={followingUser._id}
                  className="w-[200px] flex flex-col items-center justify-center border border-white rounded-lg shadow-md overflow-hidden p-3"
                >
                  <Link to={`/profile/${followingUser._id}`} className="block text-center">
                    <img
                      src={followingUser?.profilePhoto?.url}
                      alt={`${followingUser.username}'s profile`}
                      className="w-14 h-14 mx-auto mt-2 rounded-full object-cover"
                    />
                    <h3 className="text-lg font-medium mb-2 mt-4">{followingUser.username}</h3>
                  </Link>
                 
                </div>
                </div>
              ))
            ) : (
              <div className="text-gray-500 flex items-center justify-center mt-12"><GoPeople size={64} /></div>
            )}
          </div>
        </div>
      )}

      {/* Followers Tab */}
      {activeTab === 'followers' && (
        <div>
          <h2 className="text-2xl font-semibold mb-6">Followers</h2>
          <div className="">
            {user?.followers?.length > 0 ? (
              user.followers.map((follower) => (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                <div key={follower._id} className="w-[200px] flex flex-col items-center justify-center border border-white rounded-lg shadow-md overflow-hidden p-3">
                  <Link to={`/profile/${follower._id}`} className="block text-center">
                    <img
                      src={follower?.profilePhoto?.url}
                      alt={`${follower.username}'s profile`}
                      className="w-14 h-14 mx-auto mt-2 rounded-full object-cover"
                    />
                    <h3 className="text-lg font-medium mb-2 mt-4">{follower.username}</h3>
                  </Link>
                
                </div>
                </div>
              ))
            ) : (
              <div className="text-gray-500 flex items-center justify-center mt-12"><GoPeople size={64} /></div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Following;


