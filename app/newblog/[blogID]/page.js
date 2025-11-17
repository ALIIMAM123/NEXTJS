
const BlogDetailPage = async({params}) => {
     const {blogID} = await  params;
    // console.log(blogID ,'BlogIdNew===')
    // if(blogID % 2 == 0){
    //     throw Error('Please dont use even number')
    // }

    // if(Math.random() >0.5){
    //     console.log(Math.random() ,'randomnumber')

    //      throw Error('Please dont use even number')
    // }

    return(
        <div>
            <h1>Blog Detail Page - {blogID}</h1>
        </div>
    )
}

export default BlogDetailPage;
