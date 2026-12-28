import Link from "next/link";
import React, { useState } from "react";
import { links } from "./MyLinks";
import { getDesign } from "../../../data/lab";
import { FiChevronUp, FiChevronDown } from "react-icons/fi";

// Fixed in 2026: the clickable headings are buttons (keyboard works), the desktop panel
// also opens on click or Enter, Esc or leaving the menu closes it, <li> items sit in a <ul>, and
// links to CSS Lab designs that are not online yet are left out (no links to a 404 page).
const isDev = process.env.NODE_ENV === "development";
const isOnline = (href) => {
  const design = getDesign(href.split("/").pop());
  return !design || design.ready || isDev;
};
const onlineSublinks = (sublinks) =>
  sublinks
    .map((s) => ({ ...s, sublink: s.sublink.filter((l) => isOnline(l.link)) }))
    .filter((s) => s.sublink.length > 0);

const NavLinks = () => {
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");

  return (
    <>

      {links.map((link) => {
        const sublinks = onlineSublinks(link.sublinks);
        return (
        <div
          key={link?.name}
          onKeyDown={(e) => {
            if (e.key === "Escape") { setHeading(""); setSubHeading(""); e.currentTarget.querySelector("button")?.focus(); }
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) { setHeading(""); setSubHeading(""); }
          }}
        >
          <div className="px-3 text-left md:cursor-pointer group ">
            <button
              type="button"
              aria-expanded={heading === link.name}
              className="w-full md:w-auto py-7 flex justify-between items-center md:pr-0 pr-5 group"
              onClick={() => {
                heading !== link.name ? setHeading(link.name) : setHeading("");
                setSubHeading("");
              }}
            >
              {link.name}
              <span className="text-xl md:hidden inline" aria-hidden="true">
                {heading === link.name ? <FiChevronUp /> : <FiChevronDown />}
              </span>
              <span className="text-xl md:mt-1 md:ml-2  md:block hidden group-hover:rotate-180 " aria-hidden="true">
                <FiChevronDown />
              </span>
            </button>
            {link.submenu && (
              <div>
                <div className={`absolute top-20 hidden group-hover:md:block hover:md:block ${heading === link.name ? "md:block" : ""}`}>
                  <div className="py-3">
                    <div className="w-4 h-4 left-3 absolute mt-1.5 bg-gray-900 rotate-45"></div>
                  </div>
                  <div className="bg-gray-900 p-5 rounded-lg shadow-lg shadow-slate-500 grid grid-cols-3 gap-10">
                    {sublinks.map((mysublinks) => (
                      <div key={mysublinks.Head}>
                        <h2 className="text-lg font-semibold text-gray-300">
                          {mysublinks.Head}
                        </h2>
                        <ul>
                        {mysublinks.sublink.map((slink) => (
                          <li
                            className="text-sm text-gray-400 my-2.5"
                            key={slink.name}
                          >
                              <Link href={slink.link} className="hover:text-blue-600">
                              {slink.name}
                            </Link>
                          </li>
                        ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* mobile menus */}

          <div className={`${heading === link.name ? "md:hidden" : "hidden"}`}>
            {/* sublinks */}
            {sublinks.map((slinks) => (
              <div key={slinks.Head}>
                <div>
                  <button
                    type="button"
                    aria-expanded={subHeading === slinks.Head}
                    onClick={() =>
                      subHeading !== slinks.Head
                        ? setSubHeading(slinks.Head)
                        : setSubHeading("")
                    }
                    className="w-full py-4 pl-7 font-semibold md:pr-0 pr-5 flex justify-between items-center "
                  >
                    {slinks.Head}
                    <span className="text-xl md:mt-1 md:ml-2 inline" aria-hidden="true">
                      {subHeading === slinks.Head ? (
                        <FiChevronUp />
                      ) : (
                        <FiChevronDown />
                      )}
                    </span>
                  </button>
                  <ul
                    className={`${
                      subHeading === slinks.Head ? "md:hidden" : "hidden"
                    }`}
                  >
                    {slinks.sublink.map((slink) => (
                      <li className="py-3 pl-14" key={slink.name}>
                        <Link href={slink.link}>{slink.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
        );
      })}
    </>
  );
};

export default NavLinks;
