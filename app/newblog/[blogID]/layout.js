import React from 'react'

const layout = ({children}) => {
    throw new Error('Error from layout')

  return (
    <div>
      <h1>This is Layout .....</h1>
      {children}
    </div>
  )
}

export default layout
