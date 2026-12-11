import React from "react";
import { useDispatch } from "react-redux";
import { toggleSidePanel } from "../../utils/Redux/appSlice";

const Header = () => {
  const dispatch = useDispatch()
  return (
    <div className="grid grid-cols-12 items-center px-4 py-3 shadow-sm ">
      {/* Left: Logo */}
      <div className="col-span-2 flex items-center gap-4 max-sm  ">
        <img
          className="w-5 mr-5"
          alt="hamburger"
          src="https://img.icons8.com/?size=100&id=0Dz6dK7b1UiN&format=png&color=000000"
          onClick={()=>dispatch(toggleSidePanel())}
        />
        <img
          className="w-25 h-6"
          alt="logo"
          src="https://upload.wikimedia.org/wikipedia/commons/3/34/YouTube_logo_%282017%29.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail_unscaled&_=20170829160812"
        />
      </div>
      {/* Center: Search bar */}
      <div className="col-span-9 flex justify-center text-center">

        <input className="w-2/3 h-8 border border-gray-300 rounded-l-full px-4 py-1 focus:outline-none" />
        <button className="h-8 border border-l-0 border-gray-300  rounded-r-full px-4 py-1 bg-gray-100">
          <img
            className="h-5 w-5 object-contain"
            alt="searchicon"
            src="https://img.icons8.com/?size=100&id=132&format=png&color=000000"
          />
        </button>
      </div>
      {/* Right: Profile */}
      <div className="col-span-1 flex items-center gap-4">
        <img
          className="w-7"
          alt="profile"
          src="https://img.icons8.com/?size=100&id=84898&format=png&color=000000"
        />
      </div>
    </div>
  );
};

export default Header;
