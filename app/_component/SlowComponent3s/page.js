import React from 'react'

const SlowComponent3s = async() => {
    const slowResponse = await fetch('https://procodrr.vercel.app/?sleep=6000');
    const data = await slowResponse.json();

  return (
    <div>
       {JSON.stringify(data?.message)}
    </div>
  )
}

export default SlowComponent3s