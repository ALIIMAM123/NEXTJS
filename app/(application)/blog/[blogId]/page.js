import { notFound } from 'next/navigation'
import React from 'react'
// http://localhost:3000/blog/123uhiuhuip111111111j?name=ali&age=25

export const dynamicParams = false;
export const revalidate = 5   //in sec 

// export const generateMetadata = async ({ params, searchParams }) => {
//     const blogId = await params.blogId
//     return {
//         title: `Blog ${blogId}`
//     }
// }

// app/blog/[blogId]/page.js
// export async function generateStaticParams() {
//   return [
//     { blogId: '1' },
//     { blogId: '2' },
//     { blogId: '3' },
//     { blogId: '4' },
//     { blogId: '5' },
//   ];
// }
// export async function  generateStaticParams(){
//     const response = await fetch('https://jsonplaceholder.typicode.com/todos');
//     const data = await response.json();
//     // console.log(data,'dataaaa')
//     return  data?.map(({id}) => ({'blogId':id.toString()}))
// }




// export default function BlogPage({ params }) {
//   return <h1>Blog ID: {params.blogId}</h1>;
// }


const BlogDetailPage = async (props) => {
    const { params, searchParams } = props;
    const { blogId } = await params;
    //   const response = await fetch('https://jsonplaceholder.typicode.com/todos');
          const response = await fetch('https://jsonplaceholder.typicode.com/todos',{
            next:{
                revalidate:5
            }
          });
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