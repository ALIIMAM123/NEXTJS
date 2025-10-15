import React from 'react'

const Comments = async() => {
// await  new Promise((resolve,reject) => setTimeout(resolve('resolved',5000)))  //wrong 
   await new Promise((resolve,reject) => setTimeout(() => resolve('resolved'),3000))
  return (
    <div> 200 Likes</div>
  )
}

export default Comments