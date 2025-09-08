import Link from 'next/link'
import React from 'react'

export const metadata = {
    title: 'About'
}
const About = () => {
    return (
        <>
            <div>Welcome to About Page !</div>
            <Link href='/' >Home</Link>
        </>

    )
}

export default About