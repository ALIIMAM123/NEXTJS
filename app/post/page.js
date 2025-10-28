'use client'

import React,{useState,useEffect} from 'react'

const Post = () => {
    const [post,setPost] = useState([]);

    const fetchPost = async() => {
     const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
     const data = await  response.json();
       setPost(data)
    }

    useEffect(() => {
    fetchPost()
    },[])
  return (
//    <div className="post-container">
//       <h1 className='post-text'>Posts</h1>
//       <div className="post-wrapper-container">
//         {post.map(({ id, title, body }) => (
//           <div className="posts-card" key={id}>
//             <div className="post-body">
//               <h2>{title}</h2>
//               <p>{body}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
    // ============================= interview ===============
    
    // <div className='parent-class'>
    //     <div className='child'>
    //     </div>
    // </div>
    // <ul className='ul-class'>
    //     <li>Home</li>
    //     <li>About us </li>
    //     <li>Contact us </li>
    //     <li>Admin</li>
    // </ul>
    <>
    {/* <p> eefe test</p> */}

    
    </>

  )
}

export default Post