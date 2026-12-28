import React from "react";
import { content } from "./Content";
import { FiSearch } from "react-icons/fi";

// Fixed in 2026: the demo search sends nothing and has a label, and the bar wraps on a phone.
const Nav3 = () => {
  const { nav } = content;
  return (
    <>
      <header className=" mt-6 flex flex-wrap gap-y-4 items-center justify-between px-4 sm:px-[40px] py-[12.5px] container bg-transparent">
        <nav aria-label="Demo menu">
          <div className="nav">
            {nav.map((item, i) => (
              <a
                key={i}
                href={item.link}
                className="text-[16px] font-[500] mr-4 sm:mr-[30px]  text-slate-200"
              >
                {item.name}
              </a>
            ))}
          </div>
        </nav>
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="w-full sm:w-[250px] h-[45px] bg-transparent border-2 border-slate-400 rounded-[6px] flex items-center "
        >
          <label htmlFor="demo-search" className="sr-only">Search (demo, nothing is sent)</label>
          <input
            id="demo-search"
            type="text"
            placeholder="search..."
            className="flex-1 min-w-0 rounded bg-transparent text-[16px] text-slate-200"
          />
          <button type="submit" aria-label="Search" className="w-[40px] h-full bg-transparent">
            <FiSearch className="text-[22px] text-slate-200" aria-hidden="true" />
          </button>
        </form>
      </header>
     
    </>
  );
};

export default Nav3;
