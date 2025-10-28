import React from 'react'

const SlowComponent1s = async() => {
    const slowResponse = await fetch('https://procodrr.vercel.app/?sleep=3000');
    const data = await slowResponse.json();
    console.log(data ,'ryruriri')

  return (
    <div>
        {JSON.stringify(data?.message)}
    </div>
  )
}

export default SlowComponent1s