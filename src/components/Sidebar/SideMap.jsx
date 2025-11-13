import React, { useState } from 'react'
import { SidebarList } from './SidebarList'
import Head from '../Head/head'
import { useNavigate } from 'react-router-dom'
import Modal from '../Pages/GeneralAnnouncementComponents.jsx/Modal'
import NewPost from '../Pages/NewPost.jsx'
import Logout from '../Identity/logout.jsx'


const SideMap = ({ onSelect }) => {
    const [openIds, setOpenIds] = useState([])
    const [active, setActive] = useState(null);
    const navigate = useNavigate();
    const [open, setOpen] = useState(false)

    const toggle = (id) => {
        const isOpen = openIds.includes(id)
        if (isOpen) {
            setOpenIds(openIds.filter(openId => openId !== id))
        } else {
            setOpenIds([...openIds, id])
        }
    }

    const handleTitleClick = (title, id, path) => {
        onSelect(title);
        setActive(id)
        navigate(path)
    }

    return (
        <div className='' >
            <Head />
            <ul className='px-[8px]'>
                {SidebarList.map((list) => {
                    const isOpen = openIds.includes(list.id);

                    return (
                        <li key={list.id}>
                            <div
                                className='flex items-center justify-between cursor-pointer mb-1.5 py-1.5 px-2'
                                onClick={() => {

                                    toggle(list.id);

                                }}
                                aria-expanded={isOpen}
                            >
                                <h1 className={`flex items-center gap-3 select-none justify-between p-[8px] mb-1 text-[#BA5D00] font-bold ${list.id === 4 ? 'text-black' : ''}`}>
                                    {list.icon && <img src={list.icon} alt="" />} {list.name}
                                </h1>
                                {list.arrow && (
                                    <img
                                        src={list.arrow}
                                        alt="Toggle Arrow"
                                        className={`transition-transform duration-300 select-none ${isOpen ? 'rotate-180' : ''}`}
                                    />
                                )}

                            </div>

                            {isOpen && list.sublinks && (
                                <ul>
                                    {list.sublinks.map((sublink) => (
                                        <li key={sublink.id}>
                                            <p className={`flex items-center gap-2.5 cursor-pointer py-[12px] px-2 select-none rounded-[2px] text-[#697D95] ${active === sublink.id
                                                ? 'bg-[#00A58E] text-white'
                                                : ''
                                                }`} onClick={() => handleTitleClick(sublink.title, sublink.id, sublink.path)}>
                                                {sublink.image && <img src={sublink.image} alt="" />} {sublink.title}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    )
                })}
                <div className='px-[8px]'>
                    <div className='mb-5'>
                        <button
                            onClick={() => setOpen(true)}
                            className="text-[#BA5D00] font-bold px-4 py-2 rounded-md cursor-pointer hover:bg-[#00A58E] hover:text-white"
                        >
                            + New Post
                        </button>

                        <Modal isOpen={open} onClose={() => setOpen(false)}>
                            <NewPost onClose={() => setOpen(false)} />
                        </Modal>
                    </div>
                    <div>
                        <Logout />
                    </div>
                </div>
            </ul>
            
        </div>
    )
}

export default SideMap