import React from 'react'
//  [...filePath]   - required catch all route  (/file ke bad atlease one route (something hona chahiye ) ) - Example = /file/one
// [[...filePath]]  - optional catch all routes ()  -agar file ke bad kuch v nhi h to roote (file wala (jaise /file) par v route roote wale file ka open hona chahiye)
// [[...filePath]]  - optional catch all route hm root level par nhi rakh skte  kyuki agar hm agar /rakhne h to app ka root oute i.e homepage se conflict hoga

export const metadata = {
    title: {
        absolute: 'My Files'
    }
}

const File = async (props) => {
    const { params } = props;
    const getParams = await params;
    const { filePath } = getParams;
    console.log(filePath, 'filePath')
    return (
        <div>Files page - File Path  -{filePath?.join('/')}</div>
    )
}

export default File