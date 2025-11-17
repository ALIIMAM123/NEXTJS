import Link from 'next/link'
import React from 'react'


const NewBlogList = () => {

  return (
    <div>
        <h1>Blog List</h1>
        <Link href='/newblog/1'>Blog-1</Link>
        <br/>
         <br/>
        <Link href='/newblog/2'>Blog-2</Link>
        <br/>
         <br/>
        <Link href='/newblog/3'>Blog-3</Link>
         <br/>
         <br/>
    </div>
  )
}

export default NewBlogList