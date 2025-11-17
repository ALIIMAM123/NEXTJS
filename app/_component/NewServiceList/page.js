"use client"

import React from 'react'
import NewServiceItem from '../NewServiceItem/page'

// const serviceList = [
//     'Web Development',
//     'App Development',
//     'Mobile Development',
//     'Desktop Development'
// ]

const NewServicesList = ({children}) => {
  return (
    <div>
        <ul>
            {/* {serviceList?.map((service) => (
                <NewServiceItem  key = {service} serviceName = {service}/>
            ))} */}
            {children}
        </ul>
    </div>
  ) 
}

export default NewServicesList