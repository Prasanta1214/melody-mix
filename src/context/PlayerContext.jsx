import { createContext, useEffect, useState } from "react"
import axios from 'axios'

export const PlayerContext = createContext()

const PlayerContextProvider = ({children})=>{
    
    const backendURL = 'http://localhost:3000'

    const [songData,setSongData] = useState([])

    const fetchSong = async()=>{
        try {
            const {data} = await axios.get(`${backendURL}/api/admin/get-music`)
            setSongData(data.musics)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=>{
        fetchSong()
    },[])
   
   
    const values={
     backendURL,
     songData,
     fetchSong,
    }

   return(
    <PlayerContext.Provider value={values}>
        {children}
    </PlayerContext.Provider>
   ) 
}
export default PlayerContextProvider