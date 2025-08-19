import React, { useContext, useRef, useState } from 'react'
import { FaPlay, FaPause } from 'react-icons/fa'
import { PlayerContext } from '../context/PlayerContext'

const NewRealeases = ({setCurrentSongImage,setCurrentSongTitle,setCurrentSongArtist}) => {
  const { songData = [], backendURL } = useContext(PlayerContext)
  const [playingSong, setPlayingSong] = useState(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const audioRef = useRef(new Audio())

  const handelPaushClick = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      setPlayingSong(null)
       setCurrentSongImage(null)
    setCurrentSongTitle(null)
    setCurrentSongArtist(null)
    }
  }

  const handelPlayClick = (song) => {
    // Defensive: check song and playingSong ids
    if (playingSong && playingSong._id === song._id) {
      return
    }
    if (audioRef.current) {
      audioRef.current.pause()
    }

    audioRef.current.src = `${backendURL}/${song.filePath}`
    audioRef.current.play()
    setPlayingSong(song)

    audioRef.current.onloadedmetadata = () => {
      setDuration(audioRef.current.duration)
    }

    audioRef.current.ontimeupdate = () => {
      setCurrentTime(audioRef.current.currentTime)
    }

    const imageUrl = `${backendURL}/${song.imageFilePath}`.replace(/\\/g,'/')
    setCurrentSongImage(imageUrl)
    setCurrentSongTitle(song.title)
    setCurrentSongArtist(song.artist)
  }

  const handelProgressClick = (e) => {
    if (audioRef.current) {
      const progressBar = e.target;
      // Fix typo: offsetWidth (not offsetwidth)
      const width = progressBar.offsetWidth;
      const rect = progressBar.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      if (duration && width) {
        const newTime = (clickX / width) * duration;
        audioRef.current.currentTime = newTime;
      }
    }
  }

  const handelVolumeChange = (e) => {
    const volume = e.target.value;
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
    }
  }

  // For debugging: see what you're getting!
  // console.log("songData", songData);

  return (
    <div className='mt-3 py-2 mb-16'>
      <div className='flex flex-row justify-between items-center text-white'>
        <h1 className='text-lg font-bold '>New Releases</h1>
        <p className='text-sm text-red-500 hover:text-white cursor-pointer mr-2'>See more</p>
      </div>
      <div className='grid grid-cols-2 gap-4 mt-4'>
        {(songData || [])
          .filter(release => release && release._id) // Filter out bad/empty/null items
          .map(release => {
            const isPlaying = playingSong && playingSong._id === release._id
            return (
              <div key={release._id} className='relative group'>
                <img src={`${backendURL}/${release.imageFilePath}`} alt={release.title} className='w-full h-40 object-cover object-top rounded-lg' />
                <div className='absolute h-40 w-full inset-0 flex items-end justify-end py-2 px-2 right-4 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg'>
                  <button
                    className='bg-red-500 p-3 rounded-full text-white hover:bg-red-600'
                    onClick={() => isPlaying ? handelPaushClick() : handelPlayClick(release)}
                  >
                    {isPlaying ? (<FaPause />) : (<FaPlay />)}
                  </button>
                </div>
                <div className='mt-2'>
                  <p className='text-white font-semibold'>{release.title}</p>
                  <p className='text-gray-400 text-sm'>{release.artist}</p>
                </div>
                {isPlaying && (
                  <div className='bottom-4 w-full flex items-center justify-between z-10'>
                    <label htmlFor="volume" className='text-white'>volume</label>
                    <input
                      type="range"
                      id='volume'
                      onChange={handelVolumeChange}
                      min='0'
                      max='100'
                      defaultValue='50'
                      className='w-16 h-0.5'
                    />
                  </div>
                )}
                {isPlaying && (
                  <div
                    className='w-full mt-2 h-0.5 cursor-pointer'
                    onClick={handelProgressClick}
                    style={{
                      background: `linear-gradient(to right, #ff0000 ${(currentTime / duration) * 100}%, #fff 0%)`
                    }}>
                  </div>
                )}
              </div>
            )
          })}
      </div>
    </div>
  )
}

export default NewRealeases
