import React from 'react'

const Comments = async (props) => {
    const { params, searchParams } = props;
    console.log(await params, await searchParams, 'rgrg')
    return (
        <div>All Comments listing </div>
    )
}

export default Comments