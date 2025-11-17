
import React from 'react'
import NewHeader from '../_component/NewHeader/page'
import NewServicesList from '../_component/NewServiceList/page'
import NewServiceItem from '../_component/NewServiceItem/page'

const RenderServerComponentInClient = () => {

    const serviceList = [
    'Web Development',
    'App Development',
    'Mobile Development',
    'Desktop Development'
]

  return (
    <div className='render-server-componentinClient'>
        <NewHeader />
        <h1>Render Server Component In Client</h1>
        <NewServicesList 
        />
        <NewServicesList>
               <h1>All Services List </h1>
         {serviceList?.map((service) => (
         <NewServiceItem  key = {service} serviceName = {service}/>
        ))} 
        </NewServicesList>
    </div>
  )
}

export default RenderServerComponentInClient    