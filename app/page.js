"use client";

import React from 'react'
export const dynamic = "force-dynamic";


const Home = () => {
  const randomNumber  = Math.random();
  console.log("Random Number:", randomNumber);


  // if(randomNumber < 0.5){
  //   throw new Error('simulated error in Home Page ')
  // }

  return (
    <div>
      {/* <p>{randomNumber.toString()}</p> */}
      <h1>This is Home Page</h1>
      <p>Welcome to the Home Page!</p>
      {/* <button onClick={() => reset()}>Try again</button> */}
    </div>
  )
}

export default Home
