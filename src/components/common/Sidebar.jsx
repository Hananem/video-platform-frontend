import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleSidebar } from '../../redux/uiSlice';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../redux/authSlice';
import { IoIosLogOut, IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { MdOutlineVideoLibrary, MdOutlineHome, MdLiveTv } from "react-icons/md";
import { GoPeople } from "react-icons/go";
import { BiCategoryAlt } from "react-icons/bi";
import Logo from "../../images/logo.png";

const Sidebar = () => {
  const { sidebarExpanded } = useSelector((state) => state.ui);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const userId = user?.user?._id;
  const isAdmin = user?.user?.isAdmin; // Check if the user is an admin

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div>
      <aside
        className={`h-screen fixed top-0 left-0 border-r shadow-sm transition-all ${
          sidebarExpanded ? 'w-64' : 'w-16'
        } hidden sm:block`}
      >
        <nav className="h-full flex flex-col">
          {/* Logo Section */}
          <div className="p-4 flex justify-between items-center">
  <Link to="/" className="p-4 flex gap-2 items-center cursor-pointer">
    <img
      src={Logo}
      alt="Logo"
      className={`transition-all ${sidebarExpanded ? 'w-14' : 'w-0'} overflow-hidden`}
    />
    <h3 className={`transition-all ${sidebarExpanded ? 'text-md' : 'w-0'} overflow-hidden`}>
      Vidly
    </h3>
  </Link>
  <button onClick={() => dispatch(toggleSidebar())} className="p-2 rounded-lg">
    {sidebarExpanded ? <IoIosArrowBack /> : <IoIosArrowForward />}
  </button>
</div>
          {/* Navigation Links */}
          <ul className="flex-1 flex flex-col gap-8 px-2">
            <SidebarItem icon={<MdOutlineHome size={24} />} text="Home" url="/" sidebarExpanded={sidebarExpanded} />
            <SidebarItem icon={<MdLiveTv size={24} />} text="Videos" url="/videos" sidebarExpanded={sidebarExpanded} />
            
            {userId && user?.user?.profilePhoto?.url && (
              <Link 
                className={`flex items-center py-2 px-3 my-1 font-medium rounded-md cursor-pointer ${
                  sidebarExpanded ? 'justify-start' : 'justify-center'
                }`} 
                to={`/profile/${userId}`}
              >
                <img
                  src={user?.user?.profilePhoto?.url}
                  alt="User"
                  className={`transition-all rounded-full ${sidebarExpanded ? 'w-9 h-9' : 'w-6 h-6'} `}
                />
                <span className={`ml-3 text-base font-medium transition-all ${
                  sidebarExpanded ? 'opacity-100 w-auto' : 'opacity-0 w-0'
                } overflow-hidden`}
                >
                  You
                </span>
              </Link>
            )}

            <SidebarItem icon={<GoPeople size={24} />} text="Following" url="/following" sidebarExpanded={sidebarExpanded} />
            
            {/* Show Category link only if user is an admin */}
            {isAdmin && (
              <SidebarItem icon={<BiCategoryAlt size={24} />} text="Category" url="/create-category" sidebarExpanded={sidebarExpanded} />
            )}

            <SidebarItem icon={<MdOutlineVideoLibrary size={24} />} text="Library" url="/library" sidebarExpanded={sidebarExpanded} />
          </ul>

          {user ? (
            <button onClick={handleLogout} className="flex items-center justify-center text-[30px] mb-4 border-t p-2">
              <IoIosLogOut />
            </button>
          ) : (
            <button onClick={() => navigate('/login')} className="text-white px-4 py-2 pr-2">
              Login
            </button>
          )}
        </nav>
      </aside>
    </div>
  );
};

const SidebarItem = ({ icon, text, url, sidebarExpanded }) => {
  return (
    <Link to={url}>
      <li className={`flex items-center py-2 px-3 my-1 font-medium rounded-md cursor-pointer ${
          sidebarExpanded ? 'justify-start' : 'justify-center'
        }`}
      >
        <span>{icon}</span>
        <span className={`ml-3 text-base font-medium transition-all ${
            sidebarExpanded ? 'opacity-100 w-auto' : 'opacity-0 w-0'
          } overflow-hidden`}
        >
          {text}
        </span>
      </li>
    </Link>
  );
};

export default Sidebar;
