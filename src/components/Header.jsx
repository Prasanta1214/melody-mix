import React, { useState } from 'react'
import NewRealeases from './NewRealeases'

const Header = () => {
  const [currentSongImage ,setCurrentSongImage]= useState(null)
   const [currentSongTitle ,setCurrentSongTitle]= useState(null)
    const [currentSongArtist ,setCurrentSongArtist]= useState(null)
  return (
   <div className='relative'>
   <header className='  bg-cover bg-no-repeat bg-top h-90 flex items-center justify-center text-white mt-2 '
    style={{
        backgroundImage:`url(${currentSongImage || 'https://i.ytimg.com/vi/9r-tT5IN0vg/maxresdefault.jpg'})`
      }}>
     <div className='absolute inset-0 bg-black/40'></div>
   
      {
        currentSongTitle && currentSongArtist && (
          <div className='absolute text-white text-center hidden xl:block'>
            <p className='text-3xl md:text-8xl font-bold mb-2 drop-shadow-lg'>{currentSongTitle}</p>
            <p className='text-xl md:text-2xl text-gray-300 font-medium drop-shadow-lg'>{currentSongArtist}</p>
          </div>
        )
      }
   </header>
   <NewRealeases
   setCurrentSongImage={setCurrentSongImage}
   setCurrentSongTitle={setCurrentSongTitle}
   setCurrentSongArtist={setCurrentSongArtist}
   /></div>
  )
}

export default Header
