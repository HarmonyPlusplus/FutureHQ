import React from 'react'
import SidebarToggle from '../../assets/sidebarToggle.png'

const Indicator = ({ title, onToggleSidebar }) => {
  return (
    <div className='flex items-center'>
      <div className='w-[230px] max-lg:hidden'>
        <h3 className='font-bold'>{title}</h3>
      </div>
      
      
      
      <div
        className='lg:hidden cursor-pointer'
        onClick={onToggleSidebar}
      >
        <img src={SidebarToggle} alt="toggle" className='w-7 h-7' />
      </div>
    </div>
  )
}

export default Indicator
