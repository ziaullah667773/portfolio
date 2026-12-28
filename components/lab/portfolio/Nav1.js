import React,{createElement, useEffect, useState} from 'react'
import {content} from "./Content"
import {HiMenuAlt2} from "react-icons/hi";

// Fixed in 2026: the opener is a real button, every icon link has a name, the hidden menu
// cannot be reached with Tab, Esc closes it, no "false" class is added, and the old
// commented-out menu is gone.
const Nav1 = () => {
  const {nav}=content;
  const [active,setActive]=useState(0)
  const [showMenu,setShowMenu]=useState(false)
  // Esc closes the menu wherever the focus is (after a link, the focus moves to the page).
  useEffect(() => {
    if (!showMenu) return;
    const onKey = (e) => { if (e.key === "Escape") setShowMenu(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [showMenu]);
  return (
    <div className='flex justify-center w-full '>
      <button type="button" onClick={()=>setShowMenu(!showMenu)} aria-expanded={showMenu} aria-controls="portfolio-menu" aria-label={showMenu ? "Close menu" : "Open menu"} className='sm:cursor-pointer fixed top-20 left-10 z-[999] rounded-lg bg-white/40 p-2'>
      <HiMenuAlt2 size={34} aria-hidden="true" />
      </button>
      <nav id="portfolio-menu" aria-label="Page menu" inert={!showMenu} className={`fixed z-[999] flex items-center gap-5 bg-slate-200/60 px-6 py-3 backdrop-blur-md rounded-full text-dark_primary duration-300 ${showMenu?"bottom-10 ":"bottom-[-100%]"}`}>
        {
          nav.map((item,i)=>(
            <a key={i} href={item.link} aria-label={item.label} title={item.label} onClick={()=> setActive(i)} aria-current={i===active ? "location" : undefined} className={`text-xl p-2.5 rounded-full sm:cursor-pointer ${i===active ? 'bg-dark_primary text-white' : ''}`}>{createElement(item.icon, { "aria-hidden": true })}</a>
          ))
        }
      </nav>
      
    </div>
  )
}

export default Nav1
