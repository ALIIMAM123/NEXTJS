'use client'

import { usePathname } from 'next/navigation'
import React from 'react'
// In not-found js we dont get params (its undefined)
//  but if we want params then we need to make that component 'use client and 
// need to use usePathname
const BlogDetailErrorPage = async () => {
    const pathName = usePathname()
    console.log(pathName)
    return (
        <div>Blog page not found ...</div>
    )
}

export default BlogDetailErrorPage