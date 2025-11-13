import React from 'react'
import SideMap from './SideMap'
import UserProfile from '../Navbar/userProfile'

const Sidebar = ({ onSelect, onClose }) => {
  return (

    <div className='h-screen border-[#BAC7D5] border-r overflow-y-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden relative max-md:w-full bg-white'>
      <div>
        <button className='absolute top-4 right-4 text-gray-600 text-xl lg:hidden' onClick={onClose} >
          ✕
        </button>

        <SideMap onSelect={onSelect} />

        <div className='mt-20 px-5 lg:hidden' >
          <UserProfile />
        </div>
      </div>
    </div>



  )
}

export default Sidebar
