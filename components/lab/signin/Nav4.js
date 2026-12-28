import React from 'react'
import {content} from "./Content";

// Fixed in 2026: the Login button opens the box through React (no listener left behind),
// and the bar wraps on a phone.
const Nav4 = ({ onLogin, open }) => {
    const {nav}=content;
  return (
    <header className='mt-6 flex flex-wrap gap-4 items-center justify-between px-4 sm:px-[100px] py-[20px] '>
        <h2 className='text-[2em] text-white'>Logo</h2>
        <nav aria-label="Demo menu">
            <div className='nav4 flex flex-wrap items-center gap-y-3'>
                {
                    nav.map((item,i)=>(
                        <a key={i} href={item.link} className="text-[16px] font-[500] mr-4 sm:mr-[30px]  text-slate-200">{item.name}</a>
                    ))
                }
                <button type="button" onClick={onLogin} aria-expanded={open} aria-controls="glass-login" className='btnlogin-popup w-[130px] h-[50px] border border-slate-100 rounded-[6px] font-[500] text-slate-100 cursor-pointer text-[1.1rem] hover:bg-slate-100 hover:text-[#162938]'>Login</button>
            </div>
        </nav>
      
    </header>
    
  )
}

export default Nav4
