import React from 'react'

// Demo menu: the links stay on this page (#underline-menu is the section below).
const links = ["Home", "About", "Product", "Services", "Contact"];

const AnimatedNav2 = () => {
  return (
    <section id="underline-menu" className='mt-6 pt-6'>
      <nav aria-label="Demo menu" className='animated-nav2 flex flex-wrap items-center justify-center min-h-[50px] py-2 sm:py-0 sm:h-[50px] bg-black text-[#ccc]  text-[1.1rem]'>
        {links.map((name) => (
          <a key={name} href="#underline-menu">{name} <span aria-hidden="true"></span></a>
        ))}
      </nav>
    </section>
  )
}

export default AnimatedNav2
