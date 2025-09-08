import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "/src/assets/opticalogo.png";

const NAV_COLOR = "#364274";
const ACCENT = "#EF4343";

/* ==== MENU DATA (edit paths if needed) ==== */
const NAV = [
  {
    label: "About Us",
    type: "twoCol",
    title: "About Us",
    left: [
      { t: "History", to: "/about-us/history" },
      { t: "Awards / Certificates", to: "/about-us/awards" },
      { t: "Events", to: "/about-us/events" },
      { t: "Message from MD", to: "/about-us/message-from-md" },
    ],
    right: [
      { t: "Customer Portfolio", to: "/about-us/customer-portfolio" },
      { t: "Corporate video", to: "/about-us/corporate-video" },
      { t: "CSR Activities", to: "/about-us/csr-activities" },
    ],
  },
  {
    label: "Manufacturing facility",
    type: "twoCol",
    title: "Manufacturing facility",
    left: [
      { t: "Optics", to: "/manufacturing/optics" },
      { t: "Coatings", to: "/manufacturing/coatings" },
      { t: "SPDT", to: "/manufacturing/spdt" },
    ],
    right: [
      { t: "Electro - Optics", to: "/manufacturing/electro-optics" },
      { t: "Turnkey Projects", to: "/manufacturing/turnkey-projects" },
    ],
  },
  {
    label: "Products",
    type: "multi",
    title: "Products",
    cols: [
      {
        h: "Aerospace/ Space",
        items: [
          { t: "Schlieren systems", to: "/products/aerospace/schlieren-systems" },
          { t: "Mirror Assemblies", to: "/products/aerospace/mirror-assemblies" },
          { t: "Nose Transparent glass", to: "/products/aerospace/nose-transparent-glass" },
          { t: "Reading lights", to: "/products/aerospace/reading-lights" },
          { t: "Space optics", to: "/products/aerospace/space-optics" },
          { t: "NAV cam lenses", to: "/products/aerospace/nav-cam-lenses" },
          { t: "EOTS", to: "/products/aerospace/eots" },
        ],
      },
      {
        h: "Defence",
        items: [
          { t: "LIDAR", to: "/products/defence/lidar" },
          { t: "FTIR", to: "/products/defence/ftir" },
          { t: "MIR", to: "/products/defence/mir" },
          { t: "Panoramic camera", to: "/products/defence/panoramic-camera" },
          { t: "Sight window", to: "/products/defence/sight-window" },
          { t: "Catadioptric lenses", to: "/products/defence/catadioptric-lenses" },
          { t: "Missile Tracker", to: "/products/defence/missile-tracker" },
        ],
      },
      {
        h: "Laser",
        items: [
          { t: "BDOC", to: "/products/laser/bdoc" },
          { t: "Light weighted high power laser mirror", to: "/products/laser/lightweight-laser-mirror" },
          { t: "AO", to: "/products/laser/ao" },
        ],
      },
      {
        h: "Scientific",
        items: [
          { t: "Optical lenses", to: "/products/scientific/optical-lenses" },
          { t: "Optical prisms", to: "/products/scientific/optical-prisms" },
          { t: "Optical windows", to: "/products/scientific/optical-windows" },
          { t: "Beam splitter", to: "/products/scientific/beam-splitter" },
          { t: "Optical Mirrors", to: "/products/scientific/optical-mirrors" },
          { t: "Optical Filter", to: "/products/scientific/optical-filter" },
        ],
      },
      {
        h: "Astronomy",
        items: [
          { t: "Telescope", to: "/products/astronomy/telescope" },
          { t: "Sensor block", to: "/products/astronomy/sensor-block" },
          { t: "Optics for TMT", to: "/products/astronomy/optics-for-tmt" },
          { t: "NISP", to: "/products/astronomy/nisp" },
          { t: "Tactics Telescope", to: "/products/astronomy/tactics-telescope" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    type: "list",
    title: "Resources",
    list: [
      { t: "Blogs", to: "/resources/blogs" },
      { t: "R&D", to: "/resources/rnd" },
      { t: "Press release", to: "/resources/press-release" },
      { t: "Publications", to: "/resources/publications" },
      { t: "Brochure", to: "/resources/brochure" },
    ],
  },
  {
    label: "Careers",
    type: "list",
    title: "Careers",
    list: [{ t: "Current Openings", to: "/careers/current-openings" }],
  },
];

export default function Header() {
  const loc = useLocation();
  const headerRef = useRef(null);
  const panelRef = useRef(null);

  const [openIdx, setOpenIdx] = useState(-1);      // which mega is open (desktop)
  const [hoveringPanel, setHoveringPanel] = useState(false);
  const [panelTop, setPanelTop] = useState(72);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  // measure header height so panel sticks exactly under it
  useEffect(() => {
    const calc = () => setPanelTop((headerRef.current?.offsetHeight || 72) - 1);
    calc();
    window.addEventListener("resize", calc, { passive: true });
    return () => window.removeEventListener("resize", calc);
  }, []);

  // close on route change / Esc
  useEffect(() => setOpenIdx(-1), [loc.pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && (setOpenIdx(-1), setMobileOpen(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // close on outside click
  useEffect(() => {
    const onDown = (e) => {
      if (!panelRef.current) return;
      if (openIdx === -1) return;
      const inPanel = panelRef.current.contains(e.target);
      const inHeader = headerRef.current?.contains(e.target);
      if (!inPanel && !inHeader) setOpenIdx(-1);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openIdx]);

  /* ===== UI helpers ===== */
  const Trigger = ({ label, idx }) => (
    <button
      type="button"
      className="relative px-1 cursor-pointer select-none text-[18px] font-medium transition-colors"
      style={{ color: NAV_COLOR, fontFamily: "Clash" }}
      onMouseEnter={() => setOpenIdx(idx)}
      onClick={() => setOpenIdx((v) => (v === idx ? -1 : idx))} // click also toggles
    >
      {label}
      {/* thin underline on active like mock */}
      <span
        className={`absolute left-0 -bottom-2 h-[2px] transition-all duration-200 ${
          openIdx === idx ? "w-full opacity-100" : "w-0 opacity-0"
        }`}
        style={{ backgroundColor: NAV_COLOR }}
        aria-hidden
      />
    </button>
  );

  const Mega = ({ item }) => (
    <div
      ref={panelRef}
      className="fixed left-78 right-0 z-[9999]"
      style={{ top: panelTop }}
      onMouseEnter={() => setHoveringPanel(true)}
      onMouseLeave={() => {
        setHoveringPanel(false);
        setOpenIdx(-1);
      }}
    >
      <div className="mx-auto w-[100vw] max-w-5xl  bg-white p-6">
        <div className="text-[22px] font-semibold text-gray-700 mb-3" style={{ fontFamily: "Clash" }}>
          {item.title}
        </div>
        <div className="h-px bg-black/10 mb-4" />

        {item.type === "twoCol" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ul className="space-y-2">
              {item.left.map((x) => (
                <li key={x.to}>
                  <Link
                    to={x.to}
                    className="block text-[16px] hover:text-[#EF4343]"
                    style={{ color: NAV_COLOR, fontFamily: "Clash" }}
                    onClick={() => setOpenIdx(-1)}
                  >
                    {x.t}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-2">
              {item.right.map((x) => (
                <li key={x.to}>
                  <Link
                    to={x.to}
                    className="block text-[16px] hover:text-[#EF4343]"
                    style={{ color: NAV_COLOR, fontFamily: "Clash" }}
                    onClick={() => setOpenIdx(-1)}
                  >
                    {x.t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {item.type === "multi" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {item.cols.map((col, i) => (
              <div key={i}>
                <div
                  className="text-[17px] uppercase tracking-wide text-[#364274] font-semibold mb-2"
                  style={{ fontFamily: "Clash" }}
                >
                  {col.h}
                </div>
                <ul className="space-y-2">
                  {col.items.map((x) => (
                    <li key={x.to}>
                      <Link
                        to={x.to}
                        className="block text-[16px] hover:text-[#EF4343]"
                        style={{ color: NAV_COLOR, fontFamily: "Clash" }}
                        onClick={() => setOpenIdx(-1)}
                      >
                        {x.t}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {item.type === "list" && (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
            {item.list.map((x) => (
              <li key={x.to}>
                <Link
                  to={x.to}
                  className="block text-[16px] hover:text-[#EF4343]"
                  style={{ color: NAV_COLOR, fontFamily: "Clash" }}
                  onClick={() => setOpenIdx(-1)}
                >
                  {x.t}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      
    </div>
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-[1000] bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 py-2.5 lg:py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Optica logo" className="h-12 lg:h-14 w-auto" />
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV.map((item, i) => (
            <div key={item.label} onMouseEnter={() => setOpenIdx(i)}>
              <Trigger label={item.label} idx={i} />
            </div>
          ))}
        </div>

        <Link
          to="/contact"
          className="hidden lg:inline-flex items-center bg-[#EF4343] text-white text-[15px] px-5 py-2 rounded hover:opacity-90"
          style={{ fontFamily: "Clash" }}
        >
          Contact Us
        </Link>

        {/* Burger */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center p-2 rounded hover:bg-black/5"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mnav"
        >
          {!mobileOpen ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M4 6h16M4 12h16M4 18h16" stroke={NAV_COLOR} strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6l-12 12" stroke={NAV_COLOR} strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Desktop mega (rendered once; stays while you scroll) */}
      {openIdx > -1 && <Mega item={NAV[openIdx]} />}

      {/* Mobile / Tablet accordion */}
     <div
  id="mnav"
  className={`lg:hidden overflow-hidden border-t border-black/10 transition-all duration-300 ${
    mobileOpen ? "max-h-[90vh]" : "max-h-0"
  }`}
>
  <nav className="px-5 py-4">
    {NAV.map((item, idx) => {
      const open = mobileExpanded === idx;
      return (
        <div key={item.label} className="border-b border-black/10">
          <button
            type="button"
            onClick={() => setMobileExpanded(open ? null : idx)}
            className="w-full flex items-center justify-between py-4 text-[18px] leading-tight font-medium"
            style={{ color: NAV_COLOR, fontFamily: "Clash" }}
          >
            <span className="pr-4">{item.label}</span>
            <span
              className={`ml-2 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            >
              ▾
            </span>
          </button>

          <div
            className={`grid transition-all duration-300 ${
              open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden pt-1 pb-5">
              {/* Section title + divider (small, like mock) */}
              <div
                className="text-[13px] uppercase tracking-wide text-gray-500 font-semibold mb-3"
                style={{ fontFamily: "Clash" }}
              >
                {item.title}
              </div>
              <div className="h-px bg-black/10 mb-3" />

              {/* Two-column sections */}
              {item.type === "twoCol" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                  <ul className="space-y-3">
                    {item.left.map((x) => (
                      <li key={x.to}>
                        <Link
                          to={x.to}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-[16px] hover:text-[#EF4343]"
                          style={{ color: NAV_COLOR, fontFamily: "Clash" }}
                        >
                          {x.t}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-3">
                    {item.right.map((x) => (
                      <li key={x.to}>
                        <Link
                          to={x.to}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-[16px] hover:text-[#EF4343]"
                          style={{ color: NAV_COLOR, fontFamily: "Clash" }}
                        >
                          {x.t}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Multi-column (Products) */}
              {item.type === "multi" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {item.cols.map((col, i) => (
                    <div key={i}>
                      <div
                        className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-2"
                        style={{ fontFamily: "Clash" }}
                      >
                        {col.h}
                      </div>
                      <ul className="space-y-3">
                        {col.items.map((x) => (
                          <li key={x.to}>
                            <Link
                              to={x.to}
                              onClick={() => setMobileOpen(false)}
                              className="block py-2 text-[16px] hover:text-[#EF4343]"
                              style={{ color: NAV_COLOR, fontFamily: "Clash" }}
                            >
                              {x.t}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Simple lists (Resources / Careers) */}
              {item.type === "list" && (
                <ul className="space-y-3">
                  {item.list.map((x) => (
                    <li key={x.to}>
                      <Link
                        to={x.to}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-[16px] hover:text-[#EF4343]"
                        style={{ color: NAV_COLOR, fontFamily: "Clash" }}
                      >
                        {x.t}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      );
    })}

    <div className="pt-4">
      <Link
        to="/contact"
        onClick={() => setMobileOpen(false)}
        className="block text-center bg-[#EF4343] text-white text-[17px] px-5 py-3 rounded-lg hover:opacity-90"
        style={{ fontFamily: "Clash" }}
      >
        Contact Us
      </Link>
    </div>
  </nav>
</div>




    </header>
  );
}
