import React, { useState, useRef, useEffect } from 'react';
import { Bell, MagnifyingGlass } from 'phosphor-react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../redux/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { FiPlus } from 'react-icons/fi';
import { NavLink } from 'react-router-dom';
import { socket, setupSocket } from '../../socket'; 
import { fetchNotifications } from '../../redux/notificationSlice';
import Logo from "../../images/logo.png";

const Navbar = () => {
  const [query, setQuery] = useState('');
  const [onlineUsers, setOnlineUsers] = useState({});
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showSearchForm, setShowSearchForm] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get user and unread notifications from Redux state
  const { user } = useSelector((state) => state.auth);
  const userId = useSelector((state) => state.auth?.user?.user?._id);
  const { unreadCount } = useSelector((state) => state.notifications);

  // Initialize socket connection when user is logged in
  useEffect(() => {
    if (userId) {
      setupSocket(userId);
    }
  }, [userId]);

  // Handle user online status via socket
  useEffect(() => {
    if (socket) {
      socket.on('userOnline', (data) => {
        setOnlineUsers((prev) => ({
          ...prev,
          [data.userId]: data.status,
        }));
      });
    }

    return () => {
      if (socket) {
        socket.off('userOnline');
      }
    };
  }, []);

  // Fetch notifications and listen for new notifications via socket
  useEffect(() => {
    dispatch(fetchNotifications());

    if (socket) {
      socket.on('receiveNotification', () => {
        dispatch(fetchNotifications());
      });
    }

    return () => {
      if (socket) {
        socket.off('receiveNotification');
      }
    };
  }, [dispatch]);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleNotificationsClick = () => {
    navigate('/notifications');
  };

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/search?query=${query}`);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="h-[70px] flex justify-between items-center py-4 mb-4 px-[6%]">
      <div className="flex gap-x-2 items-center w-full">
      {!showSearchForm && (
  <div className="flex justify-between items-center">
    <NavLink to="/" className="p-4 flex gap-2 items-center cursor-pointer">
      <img src={Logo} alt="Logo" className="w-[28px]" />
      <h3>Vidly</h3>
    </NavLink>
  </div>
)}
        <div className="relative w-full">
          <button
            onClick={() => setShowSearchForm(!showSearchForm)}
            className="w-10 h-10 md:w-0 md:h-0 p-2 bg-red rounded-full flex items-center justify-center"
          >
            <MagnifyingGlass className="text-white" />
          </button>

          {showSearchForm && (
            <div className="sm:hidden bg-deepPurple mb-8 absolute top-0 left-0 w-full max-h-[120px] px-4 flex items-center gap-2 rounded-full z-20">
              <input
                type="text"
                placeholder="Search ..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-grow bg-transparent outline-none px-2 py-2 w-full text-sm"
              />
              <button onClick={handleSearch} className="p-2 bg-secondary rounded-full flex items-center justify-center">
                <MagnifyingGlass className="text-white" />
              </button>
              <button onClick={() => setShowSearchForm(false)} className="text-white ml-2">
                &#8594;
              </button>
            </div>
          )}

          <div className="hidden border sm:flex items-center gap-2 mb-4 rounded-full py-1 px-1 shadow-sm bg-deepPurple max-w-[400px]">
            <input
              type="text"
              placeholder="Search ..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-grow bg-deepPurple outline-none px-2 py-2 rounded-full text-sm"
            />
            <button onClick={handleSearch} className="btn-primary p-2 rounded-full flex items-center justify-center">
              <MagnifyingGlass size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {user && !showSearchForm && (
        <div className="flex items-center gap-6">
          <NavLink to="/upload" className="hidden md:flex items-center gap-2justify-center bg-secondary bg-opacity-75 py-2 px-2 rounded-full">
              <FiPlus size={24} /> <p className="pr-2">Upload</p>
          </NavLink>

          <div className="relative">
            <button onClick={handleNotificationsClick} className="relative">
              <Bell size={24} />
              {unreadCount > 0 && (
                <span className="absolute top-[-2px] right-0 bg-red-500 text-white text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          <div className="relative w-full">
            <div className="relative w-8 h-8">
              <img
                src={user?.user?.profilePhoto?.url}
                alt="User"
                className="w-full h-full rounded-full cursor-pointer"
                onClick={toggleDropdown}
              />
              {onlineUsers[userId] && (
                <span className="absolute top-[5px] right-[-4px] w-[9px] h-[9px] bg-green-500 border-2 border-white rounded-full z-30"></span>
              )}
            </div>

            {isDropdownOpen && (
              <div ref={dropdownRef} className="absolute right-0 mt-6 bg-deepPurple shadow-lg rounded-lg w-48 z-20">
                <ul>
                  <li>
                    <NavLink to={`/profile/${userId}`} className="block px-4 py-2 hover:opacity-30">
                      Profile
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to={`/profile/${userId}/edit`} className="block px-4 py-2 hover:opacity-30">
                      Settings
                    </NavLink>
                  </li>
                  <li>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 hover:opacity-30">
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;





