import React from 'react'
import { Route,Routes, useLocation } from 'react-router-dom'
import SideBar from './components/SideBar'
import UploadSong from './pages/UploadSong'
import ListSong from './pages/ListSong'
import SideBarAdmin from './components/SideBarAdmin'
import Header from './components/Header'
import Display from './components/Display'
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  const location = useLocation()
  const adminPath = ['/add-music','/list-song']
  const isAdminPage = adminPath.includes(location.pathname)
  return (
    <div className=' flex relative h-screen '>
      <ToastContainer/>
     {
      isAdminPage ?(
      <>
        <SideBarAdmin/>
        <div className='flex-1 overflow-y-scroll'>
          <Routes>
            <Route path="/add-music" element={<UploadSong/>}/>
            <Route path="/list-song" element={<ListSong/>}/>
          </Routes>
        </div>
      </>): (
      <>
      <ToastContainer/>
        <SideBar/>
        <div className='flex-1 bg-black overflow-y-scroll'>
          <Header />
        </div>
        <div className=' bg-black hidden lg:block p-2'>
          <Display/>
        </div>
      </>)
     }
    </div>
  )
}

export default App
