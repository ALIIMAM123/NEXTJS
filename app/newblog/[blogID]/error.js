"use client"

import { useRouter } from 'next/navigation';
import React, { startTransition } from 'react'

const BlogError = ({error,reset}) => {
    const router = useRouter();
    console.log(error ,'error')
    console.dir(error ,'errorDir')
  return (
    <div>
        <h1>An Error Occured  in blog page...</h1>
          <button onClick = {() => {
              startTransition(() => {
                router.refresh()
                reset()
              })
            }}>Try Again</button>
    </div>
  )
}

export default BlogError