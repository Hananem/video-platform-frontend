import React from "react";
import { NavLink } from "react-router-dom";
import { MdOutlineVideoLibrary, MdOutlineHome } from "react-icons/md";
import { GoPeople } from "react-icons/go";
import { IoIosLogIn } from "react-icons/io";
import { FaPlusCircle } from "react-icons/fa";
import { BiCategoryAlt } from "react-icons/bi";
import { useSelector } from "react-redux";

const BottomNav = () => {
  const userId = useSelector((state) => state.auth?.user?.user?._id);
  const { user } = useSelector((state) => state.auth);
  const isAdmin = user?.user?.isAdmin; // Check if the user is an admin

  return (
    <div className="fixed md:hidden bottom-0 left-0 right-0 bg-primary shadow-md border-t flex justify-around py-3 z-50">
      <NavLink to="/" className="flex flex-col items-center">
        <MdOutlineHome size={20} />
        <span className="text-xs">Home</span>
      </NavLink>

      <NavLink to="/following" className="flex flex-col items-center">
        <GoPeople size={20} />
        <span className="text-xs">Following</span>
      </NavLink>

      {/* Show upload button only if userId exists */}
      {userId && (
        <NavLink to="/upload" className="flex flex-col items-center">
          <FaPlusCircle size={20} className="text-secondary" />
        </NavLink>
      )}

      <NavLink to="/library" className="flex flex-col items-center">
        <MdOutlineVideoLibrary size={20} />
        <span className="text-xs">Library</span>
      </NavLink>

      {/* Show category icon only if user is an admin */}
      {isAdmin && (
        <NavLink to="/create-category" className="flex flex-col items-center">
          <BiCategoryAlt size={20} />
          <span className="text-xs">Category</span>
        </NavLink>
      )}

      {/* Show profile image if user is logged in, otherwise show login icon */}
      {userId && user?.user?.profilePhoto?.url ? (
        <NavLink to={`/profile/${userId}`}>
          <img
            src={user?.user?.profilePhoto?.url}
            alt="User"
            className="w-8 h-8 rounded-full"
          />
        </NavLink>
      ) : (
        <NavLink to="/login" className="flex flex-col items-center">
          <IoIosLogIn size={24} />
          <span className="text-xs">Login</span>
        </NavLink>
      )}
    </div>
  );
};

export default BottomNav;



