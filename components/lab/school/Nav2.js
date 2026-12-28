import React, { useState } from 'react'
import {content} from "./Content"

// Fixed in 2026: the menu sticks to the top of the page instead of floating over the student
// list, it scrolls sideways inside itself on a phone, items that are not part of this demo
// are not links, and no "false" class is added.
const Nav2 = () => {
    const {nav}=content
    const [active,setActive]=useState(0)
  return (
    <div className='sticky top-2 z-[999] px-4 sm:px-10 pt-2'>
      <nav aria-label="Dashboard menu" className='rounded-lg p-2 flex flex-nowrap lg:flex-wrap overflow-x-auto lg:overflow-visible items-center gap-2 lg:gap-5 bg-slate-200/60 px-6 py-3 backdrop-blur-md  text-dark_primary shadow-sm shadow-slate-400 border border-slate-300'>
        {
          nav.map((item,i)=> item.link ? (
            <a key={i} href={item.link} onClick={()=>setActive(i) } aria-current={i===active ? "location" : undefined} className={`whitespace-nowrap text-xl p-2.5 rounded-lg ${i===active ? "bg-green-800 text-white shadow-sm shadow-slate-400 border border-slate-300" : ""}`}>{item.name}</a>
          ) : (
            <span key={i} title="Not part of this demo" className='whitespace-nowrap text-xl p-2.5 rounded-lg opacity-70 cursor-not-allowed'>{item.name}</span>
          ))
        }
      </nav>
    </div>
  )
}

export default Nav2
