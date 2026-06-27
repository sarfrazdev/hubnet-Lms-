import React from "react";
import logo from "/src/assets/logo.png";
import { Link, useNavigate } from "react-router-dom"
import userIcon from "/src/assets/user_icon.svg"
import { useClerk, UserButton, useUser } from "@clerk/react";

const Navbar = () => {

  const isCourseListPage = location.pathname.includes('/course-list')
  const navigation = useNavigate()


  const {openSignIn} = useClerk()

  const {user} = useUser()


  return (
    <div className={`flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36  border-b border-gray-500  py-4 ${isCourseListPage ? 'bg-white ' : 'bg-cyan-100/70'}`}>
      <img src={logo} alt="Logo" className="w-28 h-15 lg:w-28 cursor-pointer" onClick={() => navigation('/')} />
      <div className="hidden md:flex  items-center gap-5  text-gray-500">
        <div className="flex items-center gap-3">
        {user && (
          <>
            <button>Become Educator </button>|
            <Link to="/my-enrollments">My Enrollments</Link>
          </>
        )}
      </div>
      {user  ? <UserButton/>
:        <button  onClick={()=>openSignIn()} className="bg-blue-600 text-white  rounded-full px-5  py-2 cursor-pointer" >Create Account </button>}
      </div>

      {/* for phone screen */}
      <div className="md:hidden flex items-center gap-2 sm:gap-5 text-gray-500">
        <div className="flex items-center gap-1 sm:gap-2 max-sm:text-xs" >
          {user && (
            <>
              <button>Become Educator</button>
              <Link to="/my-enrollments">My Enrollments</Link>
            </>
          )}
        </div>
      { 
      user ? <UserButton/> :
      <button onClick={()=>openSignIn()}><img src={userIcon} alt="profile" className="w-8 h-8" /></button>}

      </div>
    </div>
  );
};

export default Navbar;
