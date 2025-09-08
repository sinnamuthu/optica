import React, { useEffect, useState, useCallback } from "react";
import logo from "/src/assets/opticalogo.png";

const NAV_ITEMS = ["About Us", "Manufacturing Facility", "Products", "Resources", "Careers"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia("(min-width:1024px)").matches);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggle = useCallback(() => setOpen(v => !v), []);
  const close  = useCallback(() => setOpen(false), []);

  // Esc to close (mobile)
  useEffect(() => {
    const onKey = e => e.key === "Escape" && close();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Track desktop breakpoint changes
  useEffect(() => {
    const mq = window.matchMedia("(min-width:1024px)");
    const onChange = e => setIsDesktop(e.matches);
    mq.addEventListener?.("change", onChange);
    mq.addListener?.(onChange);
    return () => {
      mq.removeEventListener?.("change", onChange);
      mq.removeListener?.(onChange);
    };
  }, []);

  // Desktop: change bg on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(isDesktop ? window.scrollY > 10 : false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isDesktop]);

  // Close dropdown if we resize up to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) close();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [close]);

  const handleClick = (label) => {
    console.log("Clicked:", label);
    close();
  };

  const headerBg = isDesktop && isScrolled ? "bg-[#F1F1F1]" : "bg-white";

  return (
    <header className={`sticky top-0 z-50 ${headerBg} border-b border-black/5 transition-colors duration-300`}>
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 py-2.5 lg:py-3 flex items-center justify-between">
        {/* Logo (slightly smaller on mobile) */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Optica Logo" className="h-14 sm:h-10 lg:h-16 w-auto" />
        </div>

        {/* Desktop nav (lg+) */}
        <nav className="hidden lg:flex items-center gap-10">
          {NAV_ITEMS.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => handleClick(label)}
              className="text-[#1F2D5D] text-[19px] font-medium hover:text-[#EF4343] transition-colors"
              style={{ fontFamily: "Clash" }}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA (lg+) */}
        <button
          type="button"
          onClick={() => handleClick("Contact")}
          className="hidden lg:inline-flex bg-[#EF4343] text-white text-[16px] px-5 py-2 rounded hover:opacity-90 transition-opacity"
          style={{ fontFamily: "Clash" }}
        >
          Contact Us
        </button>

        {/* Burger (mobile + tablet) */}
        <button
          type="button"
          onClick={toggle}
          aria-controls="mobile-menu"
          aria-expanded={open}
          className="lg:hidden inline-flex items-center justify-center p-2 rounded hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4343]"
        >
          <span className="sr-only">Toggle menu</span>
          {!open ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="#1F2D5D" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6l-12 12" stroke="#1F2D5D" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Simple dropdown panel for mobile/tablet */}
      <div
        id="mobile-menu"
        className={`
          lg:hidden overflow-hidden border-t border-black/5 bg-white
          transition-all duration-300
          ${open ? "max-h-[70vh] opacity-100" : "max-h-0 opacity-0"}
        `}
        aria-hidden={!open}
      >
        <nav className="px-4 py-2" role="menu">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((label) => (
              <li key={label} className="border-b border-black/5">
                <button
                  type="button"
                  onClick={() => handleClick(label)}
                  className="w-full text-left text-[#1F2D5D] text-[17px] py-3 hover:text-[#EF4343] transition-colors"
                  style={{ fontFamily: "Clash" }}
                  role="menuitem"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          <div className="pt-3 pb-4">
            <button
              type="button"
              onClick={() => handleClick("Contact Us")}
              className="w-full bg-[#EF4343] text-white text-[17px] px-4 py-3 rounded hover:opacity-90 transition-opacity"
              style={{ fontFamily: "Clash" }}
              role="menuitem"
            >
              Contact Us
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
