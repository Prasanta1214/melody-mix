import React from 'react'
import  { assets } from '../assets/assets'
import { IoMdHome } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { BsGrid1X2 } from "react-icons/bs";
import { CiHeadphones } from "react-icons/ci";

const SideBar = () => {
  return (
    <div className='bg-gradient-to-l from-black  to-gray-700 min-h-screen space-y-16 p-[1vw] items-center flex flex-col'>
     <img src={assets.logo}  alt="logo" className='mt-1 w-10 md:w-24  cursor-pointer' />
      <div className='flex flex-row items-center justify-center gap-5 py-2 px-2'>
        <div className='bg-red-500 w-full flex flex-row items-center justify-center gap-2 py-2 px-2 rounded-lg cursor-pointer'>
          <IoMdHome className='text-2xl text-white'/>
            <p className='text-lg font-semibold hidden md:block text-white'>Home</p>
        </div>
      </div>
      <div className='flex flex-row items-center justify-center gap-5 py-2 px-2'>
        <div className='hover:bg-red-500 w-full flex flex-row items-center justify-center gap-2 py-2 px-2 rounded-lg cursor-pointer'>
          <BsGrid1X2 className='text-2xl text-white'/>
            <p className='text-lg font-semibold hidden md:block text-white'>Browser</p>
        </div>
      </div>
      <div className='flex flex-row items-center justify-center gap-5 py-2 px-2'>
        <div className='hover:bg-red-500 w-full flex flex-row items-center justify-center gap-2 py-2 px-2 rounded-lg cursor-pointer'>
          <CiHeart className='text-2xl text-white'/>
            <p className='text-lg font-semibold hidden md:block text-white'>Favorite</p>
        </div>
      </div>
      <div className='flex flex-row items-center justify-center gap-5 py-2 px-2'>
        <div className='hover:bg-red-500 w-full flex flex-row items-center justify-center gap-2 py-2 px-2 rounded-lg cursor-pointer'>
          <CiHeadphones className='text-2xl text-white'/>
            <p className='text-lg font-semibold hidden md:block text-white'>Library</p>
        </div>
      </div>
    </div>
  )
}

export default SideBar
