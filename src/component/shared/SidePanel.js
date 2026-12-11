import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";


const SidePanel = () => {
  const showPanel=useSelector((store)=>store.app.sidePanel);

  const mainItems = [
    { label: "Home", to: "/" },
    { label: "Shorts", to: "/" },
  ];

  const subscriptions = [
    "Tech Channel",
    "Music",
    "Gaming",
    "Sports",
    "Movies",
  ];

  const exploreItems = [
    "Trending",
    "Shopping",
    "Music",
    "Live",
    "Gaming",
    "News",
    "Sports",
  ];

if(!showPanel) return null;

  return (
    <aside className="w-52 shrink-0 min-h-screen border-r border-gray-200 bg-white p-3 text-sm ">
      {/* Main */}
      <div className="space-y-1">
        {mainItems.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="block rounded-lg px-3 py-2 font-medium hover:bg-gray-100"
          >
            {item.label}
          </Link>
        ))}
      </div>

      <hr className="my-3 border-gray-200" />

      {/* Subscriptions */}
      <div>
        <h2 className="px-3 pb-2 font-semibold text-gray-800">Subscriptions</h2>
        <ul className="space-y-1">
          {subscriptions.map((channel) => (
            <li
              key={channel}
              className="cursor-pointer rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              {channel}
            </li>
          ))}
        </ul>
      </div>

      <hr className="my-3 border-gray-200" />

      {/* Explore */}
      <div>
        <h2 className="px-3 pb-2 font-semibold text-gray-800">Explore</h2>
        <ul className="space-y-1">
          {exploreItems.map((item) => (
            <li
              key={item}
              className="cursor-pointer rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default SidePanel;
