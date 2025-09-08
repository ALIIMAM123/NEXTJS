import React from 'react'

export const metadata = {
    title: 'Services',
}

const ServicesLayout = ({ children }) => {
    return (
        <section>
            <h1>Services Layout</h1>
            <div>{children}</div>
        </section>

    )
}

export default ServicesLayout

