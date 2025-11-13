import React, { useState } from 'react'
import Sidebar from './Sidebar/Sidebar'
import Navbar from './Navbar/Navbar'
import Main from './Main'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  const [selectedTitle, setSelectedTitle] = useState('')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const handleTitleClick = (title) => setSelectedTitle(title)
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen)

  return (
    <div className='flex'>
      <div className={`max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:h-screen max-lg:w-[100%] max-lg:bg-white max-lg:z-50 max-lg:transition-transform max-lg:duration-300 ${isSidebarOpen ? 'max-lg:translate-x-0' : 'max-lg:-translate-x-full'} w-[20%] lg:w-[18%]`}>
        <Sidebar onSelect={handleTitleClick} onClose={toggleSidebar} />
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <div className='w-[80%] lg:w-[82%] max-lg:w-[100%]'>
        <Navbar title={selectedTitle} onToggleSidebar={toggleSidebar} />
        <Main>
          <Outlet />
        </Main>
      </div>
    </div>
  )
}

export default Layout
