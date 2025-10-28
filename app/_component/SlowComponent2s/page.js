import React from 'react'

const SlowComponent2s = async() => {
    const slowResponse = await fetch('https://procodrr.vercel.app/?sleep=4000');
    const data = await slowResponse.json();

  return (
    <div>
        {JSON.stringify(data?.message)}
    </div>
  )
}

export default SlowComponent2s