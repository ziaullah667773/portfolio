import { useEffect } from "react";

// Gentle fade-up for sections inside <main> when they scroll into view.
// - The server HTML is always fully visible: nothing is hidden without JavaScript.
// - After the page loads, only sections that are still BELOW the screen get hidden,
//   so nothing you can already see flashes or disappears.
// - The Hero is outside <main>, so it never animates.
// - With "reduce motion" turned on, this does nothing.
export default function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    // When the page is opened at /#projects, never hide that section or anything above it.
    const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("reveal-hidden"); // CSS fades it in
        observer.unobserve(entry.target);
      });
    });

    document.querySelectorAll("main > section").forEach((section) => {
      const belowScreen = section.getBoundingClientRect().top > window.innerHeight;
      const atOrAboveTarget = target && !(target.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING);
      if (!belowScreen || atOrAboveTarget) return;
      section.classList.add("reveal", "reveal-hidden");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);
}
