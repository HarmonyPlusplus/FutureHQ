import React from 'react'
import {useState} from 'react'
import Gencom from './Gencom'
import SideArticle from './SideArticle'

const GeneralAnnouncement = () => {
   const [selectedPost, setSelectedPost] = useState(null);

  const handlePostClick = (post) => {
    setSelectedPost(post);
  };

  const handleClose = () => {
    setSelectedPost(null);
  };

  return (
    <div className='flex h-screen w-full bg-gray-50 '>
      <div className='flex-1 overflow-y-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-10 pt-10 md:px-18 md:py-10 max-md:px-1 max-md:py-2 '>
        <Gencom onPostClick={handlePostClick} />
      </div>

      <div className=''>
        <SideArticle post={selectedPost} onClose={handleClose} />
      </div>
    </div>
  )
}

export default GeneralAnnouncement
