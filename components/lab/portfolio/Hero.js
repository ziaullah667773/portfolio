import React from 'react'
import {content} from "./Content";
import {motion} from "framer-motion"

// Fixed in 2026: "transition" and "staggerChildren" were misspelled. With the spelling fixed,
// the old values (5 s delay, 5 s fade) would hide the page for 5 seconds, so the fade-up now
// takes 1 s with no delay. Also: unused imports and the empty z-[] class removed, "ZIA" has
// a dark outline so it can be read on the light panel, the name no longer pushes the page
// wider than a phone, the photo has alt text, and "Hire Me" is a link to the Hire Me section.
const easing=[0.6,-0.5,0.01,0.99];
const fadeInUp={
  initial:{
    y:60,
    opacity:0
  },
  animate:{
    y:0,
    opacity:1,
    transition:{
      duration:1,
      ease:easing
    }
  },
}
const stagger={
  animate:{
    transition:{
      staggerChildren:0.1
    }
  }
}

const Hero = () => {
    const {hero}=content;

  return (
    <motion.div initial='initial' animate='animate'>
    <motion.section variants={stagger} id='home'>
      <motion.div variants={fadeInUp}  className='min-h-screen relative overflow-hidden flex md:flex-row flex-col-reverse md:items-end justify-center  items-center z-0'>
        <div    className='absolute h-full md:w-4/12 w-8/12 top-0 right-0 bg-primaryLinear bottom-0 z-[-1] '>
           <h2 className='lg:text-6xl text-3xl font-extrabold font-sans  rotate-90 absolute md:top-[30%] top-[6rem] right-[-14%] text-[#EAF2F2]'> 
           <span className='[-webkit-text-stroke:1.5px_#06223F] [paint-order:stroke_fill]'>{hero.firstName}</span>{" "}
            <motion.span initial={{y:-200,opacity:0}} animate={{y:0,opacity:1}} transition={{type:"tween" ,duration:3}} className='inline-block text-dark_primary'>{hero.LastName}</motion.span>
           </h2>
        </div>
        {/* first col */}
        <motion.div initial={{y:-70,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.2,duration:1}} className='pb-16 px-6 pt-5'>
            <h2 className='text-5xl font-bold font-Poppins text-dark_primary'>{hero.title}</h2>
            <br />
            <div className='flex justify-end'>
                <a href="#hireme" className='font-sans btn '>{hero.btnText}</a>
            </div>
            <div className='flex flex-col gap-10 mt-10'>
                {
                    hero.hero_content.map((content,i)=>(
                        <div key={i} className={`flex items-center gap-5 w-80 ${i===1 ? "flex-row-reverse text-right" : ""}`}>
                            <h3 className='text-5xl text-dark_primary font-Poppins'>{content.count}</h3>
                            <p className='text-[0.95rem] text-dark_primary font-Poppins'>{content.text}</p>
                        </div>
                    ))
                }
            </div>
        </motion.div>
        {/* second col */}
        <div className='md:h-[37rem] md:w-[38rem]  h-96'>
        <motion.img initial={{x:60,opacity:0}} animate={{x:0,opacity:1}} transition={{type:"tween" ,duration:2}} src={hero.image} alt="Zia Ullah in a grey suit" className='h-full  object-cover' />

        </div>
      </motion.div>
    </motion.section>
    </motion.div>
  )
}

export default Hero
