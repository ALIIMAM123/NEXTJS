import React from 'react'
// http://localhost:3000/blog/123uhiuhuip111111111j?name=ali&age=25
const BlogDetailPage = async (props) => {
    const { params, searchParams } = props;
    const { slugId } = await params;
    return (
        <>
            <div>Blog Deail page - slug- {slugId}</div>
        </>
    )
}

export default BlogDetailPage