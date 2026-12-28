import React from "react";

// Demo menu: the links stay on this page (#gradient-menu is the section below).
const links = ["Home", "About", "Services", "Product", "Contact"];

const AnimatedNav = () => {
  return (
    <section id="gradient-menu" className="min-h-screen pt-5 text-white">
      <header className="mt-6 flex items-center justify-center px-4">
        <nav aria-label="Demo menu" className="animated-nav relative bg-[#222] rounded-[8px] h-[50px] w-[500px] max-w-full flex items-center justify-center" >
            {links.map((name) => (
              <a key={name} href="#gradient-menu">{name}</a>
            ))}
            <span aria-hidden="true"></span>
        </nav>
      </header>
    </section>
  );
};

export default AnimatedNav;
