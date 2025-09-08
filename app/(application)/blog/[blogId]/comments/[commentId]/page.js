import React from 'react'

const CommentDetailsPage = async (props) => {
    const { params, searchParams } = props;
    const paramsId = await params;
    const searchParamss = await searchParams;
    console.log(paramsId, searchParamss, 'commentDetails')
    const { blogId, commentId } = paramsId;
    return (
        <>
            <div>CommentDetailsPage</div>
            <div>Comment id {commentId} of BlogId - {blogId} </div>
        </>
    )
}

export default CommentDetailsPage