import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from "./shared/Header"
import SidePanel from "./shared/SidePanel"


const Body = () => {
  return (
    <div>
      <Header />
      <div className="flex">
        <SidePanel />
        <main className="flex-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Body