'use client'
import React,{useState} from 'react'


const Likes = () => {
   const [likes,setLikes] = useState(0);

   const handleIncCount = () => {
    setLikes((count) => count + 1)
   }
    if(typeof localStorage !== 'undefined' && typeof window !== 'undefined'){
    console.log(localStorage ,'localstorage');
    console.log(window ,'window')

    }
  
  return (
    <div onClick={handleIncCount}>Like-{likes}</div>
  )
}

export default Likes