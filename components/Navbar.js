import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { FiMenu, FiX } from "react-icons/fi";

// Same order as the sections on the home page. "/#about" works from every page.
const links = [["Home", "home"], ["About", "about"], ["Projects", "projects"], ["Skills", "skills"], ["Experience", "experience"]];
const allIds = [...links.map(([, id]) => id), "contact"];

// Which section is in the middle of the screen right now? (home page only)
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled || !("IntersectionObserver" in window)) return;
    // A thin line across the screen, 40% from the top: the section it crosses is active.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -59% 0px" }
    );
    allIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    // Contact is short and may never reach that line: at the very bottom, it is active.
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) setActive("contact");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);
  return active;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { pathname } = useRouter();
  const sectionInView = useActiveSection(pathname === "/");
  // On a project page, "Projects" is the active link.
  const active = pathname.startsWith("/projects") ? "projects" : sectionInView;

  // Props for one menu link: cyan when it is the active one, "idle" colours otherwise.
  const linkProps = (id, base, idle) => ({
    href: `/#${id}`,
    "aria-current": active === id ? "location" : undefined,
    className: `${base} ${active === id ? "text-cyan-300" : idle}`,
  });

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-gray-900/95 border-b border-gray-700">
      <div className="wrap h-20 flex items-center justify-between">
        <a href="/#home" onClick={close} className="text-3xl font-medium text-white">Zia<span className="text-cyan-400">Ullah</span></a>

        <ul className="hidden md:flex items-center gap-1 lg:gap-4 font-medium">
          {links.map(([name, id]) => (
            <li key={id}><a {...linkProps(id, "px-3 py-3", "text-gray-300 hover:text-white")}>{name}</a></li>
          ))}
          <li className="ml-2"><a href="/#contact" aria-current={active === "contact" ? "location" : undefined} className="btn-primary">Contact Me</a></li>
        </ul>

        <button type="button" className="md:hidden p-2 text-3xl text-white" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <ul id="mobile-menu" className="md:hidden wrap pb-6 text-lg">
          {[...links, ["Contact", "contact"]].map(([name, id]) => (
            <li key={id}><a onClick={close} {...linkProps(id, "block py-3 border-t border-gray-700", "text-gray-200")}>{name}</a></li>
          ))}
        </ul>
      )}
    </nav>
  );
}
