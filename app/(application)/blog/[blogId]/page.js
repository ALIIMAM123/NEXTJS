import { notFound } from 'next/navigation'
import React from 'react'
// http://localhost:3000/blog/123uhiuhuip111111111j?name=ali&age=25



export const generateMetadata = async ({ params, searchParams }) => {
    const blogId = await params.blogId
    return {
        title: `Blog ${blogId}`
    }
}

const BlogDetailPage = async (props) => {
    const { params, searchParams } = props;
    const { blogId } = await params;
    if (blogId == 'test' || (!/^\d+$/.test(blogId))) {
        notFound()
    }
    return (
        <>
            <div>Blog Deail page - slug- {blogId}</div>
        </>
    )
}

export default BlogDetailPage