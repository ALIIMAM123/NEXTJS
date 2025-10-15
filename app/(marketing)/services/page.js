import Link from 'next/link'
import React from 'react'
    //   To make static page force to dynamic page  -> we can achieve this using force-dynamic (f - > dynamic)
    export const dynamic = "force-dynamic"


const Services = () => {
    console.log('services component is running .....')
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