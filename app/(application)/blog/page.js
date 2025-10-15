import React from 'react'
import Comments from '@/app/_component/Comments';
import Likes from '@/app/_component/Likes';
import { Views } from '@/app/_component/Views';
import Link from 'next/link';
import { Suspense } from 'react'
import Loading from '@/app/_component/Loading';


export const metadata = {
    title: 'Blog'
}




const BlogPage = async ({params}) => {
    const {blogId} = await  params;
    console.log(blogId ,'BlogId===')

    return (
        <>
            <div>
                <h1>Blog Listing</h1> 
                {/* streaming */}
                <Suspense fallback={<Loading  children= 'Like'/>}>
                 <Likes />
                </Suspense>
                <Suspense fallback={<Loading  children= 'Comment'/>}>
                <Comments />
                </Suspense> 
                <Suspense fallback={<Loading  children= 'Views'/>}>
                <Views />
                </Suspense>   
                

                <Link href='/blog/1'>Blog-1</Link>
                <br/>
                <Link href='/blog/2'>Blog-2</Link>
                  <br/>
                <Link href='/blog/3'>Blog-3</Link>
                  <br/>
                <Link href='/blog/4'>Blog-4</Link>
                  <br/>
                <Link href='/blog/5'>Blog-5</Link>

            </div>

        </>
    )
}

export default BlogPage