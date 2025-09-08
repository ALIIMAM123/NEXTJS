import Link from 'next/link'
import React from 'react'

const Services = () => {
    return (
        <>
            <div>Welcome to Services Page !</div>
            <div>
                <Link href='/services/appDev'>App Development</Link>
            </div>
            <div>
                <Link href='/services/webdev'>Web Development</Link>
            </div>
            <div>
                <Link href='/services/seo'>SEO</Link>
            </div>
            <div>
                <Link href='/services/design'>Design</Link>
            </div>
        </>

    )
}

export default Services