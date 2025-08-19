import React from 'react'
import  { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { IoIosAddCircle, IoMdMusicalNote } from 'react-icons/io'

const SideBarAdmin = () => {
  const navigate = useNavigate()
  return (
    <div className='bg-gradient-to-t from-black  to-gray-500 min-h-screen space-y-16 p-[1vw] items-center flex flex-col'>
     <img src={assets.logo} onClick={()=>navigate('/')} alt="logo" className='mt-1 w-20  cursor-pointer' />
     <div className='flex flex-col items-center gap-5  px-2'>
        <NavLink to={'/add-music'} className='flex items-center p-2 gap-2 text-white text-sm md:text-xl  font-medium rounded-xl cursor-pointer hover:bg-gray-700'>
          <IoIosAddCircle/>
          <p>Add Music</p>
        </NavLink>
        <NavLink to={'/list-song'} className='flex items-center p-2 gap-2 text-white text-sm md:text-xl font-medium rounded-xl cursor-pointer hover:bg-gray-700'>
          <IoMdMusicalNote/>
          <p>List Music</p>
        </NavLink>
     </div>
    </div>
  )
}

export default SideBarAdmin
