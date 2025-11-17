import React from 'react'

const NewServiceItem = ({serviceName}) => {
 if(typeof window == 'undefined'){
  console.log("Running Service Item as Server Component")
 }else{
  console.log("Running Service Item as Client Component")
 }
  return (
    <div className='new-service-list'>
      <li className='service-new-list-item'>{serviceName}</li>
    </div>
  )
}

export default NewServiceItem