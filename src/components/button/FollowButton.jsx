import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { followUser } from '../../redux/authSlice'; 

const FollowButton = ({ targetUserId }) => {
  const dispatch = useDispatch();
  const {  following } = useSelector((state) => state.auth.user.user); 


  const isFollowing = following?.includes(targetUserId);
  const handleFollow = () => {
     dispatch(followUser( targetUserId ));
  };

  return (
    <button
      onClick={handleFollow}
      className={`mt-4 px-4 py-2 rounded border border-2 ${
        isFollowing ? ' text-white' : ' text-white'
      }`}
    >
      {isFollowing ? 'Following' : 'Follow'}
    </button>
  );
};

export default FollowButton;

