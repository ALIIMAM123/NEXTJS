import React from 'react'
import NewHeader from '../_component/NewHeader/page'
import NewServicesList from '../_component/NewServiceList/page'
import NewServiceItem from '../_component/NewServiceItem/page'

const NewServices = () => {
 
  return (
    <div>
         <NewHeader />
         <h1>Our Services </h1>
         <NewServicesList   
         />
    </div>
  )
}

export default NewServices