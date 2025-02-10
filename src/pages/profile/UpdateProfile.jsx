// src/components/UpdateProfile.js
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchUserProfile, updateUserProfile, removeBio, deleteProfile } from '../../redux/profileSlice';

const UpdateProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userId = useSelector((state) => state.auth?.user?.user?._id); 

  // Get the user data from Redux state
  const { user, status, error } = useSelector((state) => state.profile);

  // Form state
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [password, setPassword] = useState('');
  const [showModal, setShowModal] = useState(false);

  // Fetch user profile when the component mounts or id changes
  useEffect(() => {
    if (userId) {
      dispatch(fetchUserProfile(userId)); // Fetch user profile from server
    }
  }, [dispatch, userId]);

  // Set form state when user data is available
  useEffect(() => {
    if (user) {
      setUsername(user.username || '');
      setEmail(user.email || '');
      setBio(user.bio || '');
    }
  }, [user]); // Re-run this when user data changes

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const profileData = {
      username,
      email,
      bio,
      password,
    };

    // Dispatch the update profile action
    dispatch(updateUserProfile(profileData))
    .unwrap()
    .then(() => {
      navigate(`/profile/${userId}`); // Navigate to the specific user's profile page
    })
    .catch((err) => {
      console.error('Error updating profile:', err);
    });
};

const handleDelete = () => {
  dispatch(deleteProfile())
    .unwrap()
    .then(() => navigate('/'))
    .catch((err) => console.error('Error deleting profile:', err));
};

  // Handle bio removal
  const handleRemoveBio = () => {
    dispatch(removeBio())
      .unwrap()
      .then(() => {
        setBio(''); // Clear bio in UI
      })
      .catch((err) => {
        console.error('Error removing bio:', err);
      });
  };

  // Show loading state while fetching user profile
  if (status === 'loading') {
    return <p>Loading...</p>;
  }

  // Show error if there is any issue fetching the user data
  if (status === 'failed') {
    return <p>{error || 'Failed to fetch user profile'}</p>;
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-semibold mb-4">Update Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <p className="text-red-500">{error}</p>}

        <div className="flex flex-col">
          <label htmlFor="username" className="text-sm font-medium">
            Username
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-2 bg-black p-3 border border-gray-300 rounded-lg"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 bg-black p-3 border border-gray-300 rounded-lg"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="bio" className="text-sm font-medium">
            Bio
          </label>
          <textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="mt-2 bg-black p-3 border border-gray-300 rounded-lg"
            rows="5"
          />
        </div>

          {/* Remove Bio Button */}
          <button
          type="button"
          onClick={handleRemoveBio}
          className="border text-white py-2 px-4 rounded-lg mt-2"
        >
          Remove Bio
        </button>

        <div className="flex flex-col">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 bg-black p-3 border border-gray-300 rounded-lg"
          />
        </div>

        <button
          type="submit"
          className="w-full btn btn-primary"
        >
          Update Profile
        </button>
        <button type="button" onClick={() => setShowModal(true)} className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700">Delete Profile</button>
      </form>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-deepPurple p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Confirm Deletion</h3>
            <p className="mb-4">Are you sure you want to delete your profile? This action cannot be undone.</p>
            <div className="flex space-x-4">
              <button onClick={handleDelete} className="bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700">Confirm</button>
              <button onClick={() => setShowModal(false)} className="bg-gray-300 text-black py-2 px-4 rounded-lg hover:bg-gray-400">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdateProfile;
