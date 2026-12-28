import React from 'react'

// Fixed in 2026: real Tailwind classes (font-bold, leading-7), the photo has alt text, and
// "Hire Me" links to the contact section of my portfolio.
import {content} from "./Content"

const Hireme = () => {
    const {Hireme}=content;
  return (
    <section id='hireme' className='bg-bg_light_primary min-h-screen'>
      <div className='md:container pt-14 px-5'>
      <div>
      <h2 className='text-5xl font-bold font-Poppins text-dark_primary'>{Hireme.title}</h2>
      <h4 className='md:text-4xl text-3xl !leading-relaxed font-Paprika text-gray-500'>{Hireme.subtitle}</h4>
       <br />
       <div className='flex items-center md:flex-row flex-col-reverse'>
        <img src={Hireme.image1} alt="Zia Ullah in a grey suit" className='max-w-full sm:max-w-sm' />
        <div className='border-2 border-dark_primary max-w-sm p-6 shadow-sm rounded-xl rounded-br-[8rem] sm:min-w-[22rem]'>
            <p className='text-[0.95rem] text-dark_primary font-Poppins leading-7'>{Hireme.para}</p>
            <br />
            <a href="/#contact" className='btn inline-block bg-dark_primary text-white'>{Hireme.btnText}</a>
        </div>
       </div>
      </div>
      </div>
    </section>
  )
}

export default Hireme
