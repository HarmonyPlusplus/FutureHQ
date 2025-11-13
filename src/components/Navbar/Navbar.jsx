import React from 'react';
import SearchBar from './searchBar';
import Notify from './Notify';
import UserProfile from './userProfile';
import Indicator from './indicator';

const Navbar = ({ title, onToggleSidebar }) => {
  return (
    <div
      className=" flex items-center justify-between bg-white shadow-sm px-3 py-3 md:px-5 lg:px-4 max-lg:px-2 w-full  gap-3 md:gap-5"
    >

      <div className="flex items-center gap-2 sm:gap-3 w-full md:w-auto justify-between md:justify-start">
        <Indicator title={title} onToggleSidebar={onToggleSidebar} />
        <div className="flex-1 md:flex-none">
          <SearchBar />
        </div>
      </div>

      <div className='lg:hidden'>
        <Notify />
      </div>
      <div
        className="flex items-center gap-3 sm:gap-5 w-full md:w-auto justify-end max-lg:hidden">
        <Notify />
        <UserProfile />
      </div>
    </div>
  );
};

export default Navbar;
