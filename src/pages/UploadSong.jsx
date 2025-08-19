import React, { useContext, useState } from 'react'
import { PlayerContext } from '../context/PlayerContext'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { toast } from 'react-toastify'
import axios from 'axios'
const UploadSong = () => {
  const {backendURL} = useContext(PlayerContext)
  const navigate = useNavigate()

  const [image ,setImage] = useState(false)
  const [song,setSong] = useState(false)
  const [songData,setSongData] = useState({
    title:"",
    artist:""
  })
console.log(song)
  const handelSubmitData =async (e) => {
    e.preventDefault()
   try {
     const formData = new FormData()
     formData.append('title',songData.title)
     formData.append('artist',songData.artist)
     formData.append('music',song)
     formData.append('image',image)

     const {data} = await axios.post(`${backendURL}/api/admin/add-music`,formData,)
     if(data.success){
      toast.success(data.message)
      navigate('/list-song')
      setSongData({
         title:"",
         artist:""
      })
      setImage(false)
      setSong(false)
     }else{
      toast.error(data.message)
     }


   } catch (error) {
    console.log(error)
    toast.error("Error Occured ,song not uploaded")
   }

  }
  const onchangeHandeler = async(e)=>{
    const {name,value} = e.target;
    setSongData({...songData,[name]:value})
  }

  return (
    <div className='h-screen flex items-center'>
      <form onSubmit={handelSubmitData} className='flex flex-col max-h-screen gap-8 text-gray-600 w-full max-w-xl mx-auto p-4 sm:p-6 md:p-8 shadow-lg rounded-xl shadow-black'>
        <div className='flex flex-col md:flex-row gap-6 items-center'>
          <div className='flex flex-col items-center gap-2'>
              <p className='text-sm md:text-base'>Upload Song</p>
              <input type="file"
              id='song'
              onChange={(e)=>setSong(e.target.files[0])}
              accept='audio/'
              hidden
              />
              <label htmlFor="song">
                <img src={song?assets.right_tick: assets.uploadsong} alt="upload Song" className='w-15 h-15 md:w-25 md:h-25 cursor-pointer object-contain' />
              </label>
          </div>
          <div className='flex flex-col items-center gap-2'>
             <p className='text-sm md:text-base'>Upload Image</p>
              <input type="file"
              id='image'
               onChange={(e)=>setImage(e.target.files[0])}
              accept='image/'
              hidden
              />
              <label htmlFor="image">
                <img src={image ? URL.createObjectURL(image) : assets.uploadimage} alt="upload Song" className='w-15 h-15 md:w-25 md:h-25  cursor-pointer object-contain' />
              </label>
          </div>
        </div>
        <div className='flex flex-col gap-2 w-full'>
            <label htmlFor="title" className='text-sm md:text-base'>Song Name</label>
            <input 
            type="text"
            id='title'
            name='title'
            onChange={onchangeHandeler}
            value={songData.title}
            placeholder='Song Name'
            required
            className='bg-transparent w-full p-2.5 rounded-lg outline-none'
            />
        </div>
        <div className='flex flex-col gap-2 w-full'>
            <label htmlFor="artist" className='text-sm md:text-base'>Artist Name</label>
            <input 
            type="text"
            id='artist'
             onChange={onchangeHandeler}
             value={songData.artist}
            name='artist'
            placeholder='Artist Name'
            required
            className='bg-transparent w-full p-2.5 rounded-lg outline-none'
            />
        </div>
        <button type='submit' className='text-sm md:text-base bg-black text-white py-2 px-6 md:py-3 md:px-8 rounded-lg hover:bg-gray-800'>Add</button>
      </form>
    </div>
  )
}

export default UploadSong
