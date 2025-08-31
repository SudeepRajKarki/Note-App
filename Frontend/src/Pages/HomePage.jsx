import React, { useEffect, useState } from 'react'
import Navbar from '../components/navbar'
import RateLimitedUI from '../components/RateLimitedUI';
import axios from 'axios'
import toast from 'react-hot-toast'
const HomePage=()=> {
  const [isratelimited,Setisratelimited]=useState(false);
  const [notes, Setnotes]=useState([]);
  const [loading, Setloading]=useState(true);

  useEffect(()=>{
    const fetchnote = async ()=>{
      try {
        const res = await axios.get("http://localhost:5001/api/notes");
        console.log(res.data);
        Setnotes(res.data);
        Setisratelimited(false);
      } catch (error) {
        console.log("error fetching the notes")
        if(error.response?.status === 429){
          console.log(error);
          Setisratelimited(true);
        }
        else{
          toast.error("Failed to load notes")
        }
      }finally{
        Setloading(false);
      }
    };
    fetchnote();
  },[])


  return (
    <>
    <Navbar/>
    
    {isratelimited && <RateLimitedUI/>}
    </>
  )
}

export default HomePage