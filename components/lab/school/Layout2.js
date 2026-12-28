import React from 'react'
import Nav2 from "./Nav2";



const Layout = ({ children }) => {

    return (
        <>
            <div className=' bg-slate-50  '>
                <Nav2  />
                <div className=' '>
                    {children}
                </div>
            </div>
        </>
    )
}

export default Layout;
