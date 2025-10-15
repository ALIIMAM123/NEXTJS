// import React from 'react'

// export const Views = () => {
//   return (
//     <div> 100 Views</div>
//   )
// }

import React from 'react'

export const Views = async() => {
 await new Promise((resolve,reject) => setTimeout(() => resolve('resolved'),3000))

  return (
    <div> 100 Views</div>
  )
}