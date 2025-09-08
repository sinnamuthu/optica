import React from "react";

// Update copy as needed
const ITEMS = [
  { year: "1985", text: "Established in 1985, Optica began its journey by delivering glass optical components and precision instruments into India’s aerospace and defense sectors." },
  { year: "2001", text: "Diversified into polymer imaging optics for cameras, sensors, and low vision aids." },
  { year: "2003", text: "Expanded precision milling capabilities for a wider range of polymer optics." },
  { year: "2004", text: "Set up an ultra-precision opto-mechanical machining facility." },
  { year: "2009", text: "Began manufacturing LED & polymer imaging lenses and backlight units." },
  { year: "2015", text: "Formed a strategic partnership in Gaggiano, France; global optics provider." },
  { year: "2017", text: "Integrated ultra-precision diamond turning and advanced metrology systems." },
  { year: "2020", text: "Installed high-speed 5-axis ultrasonic glass machining (200 mm) & 6-axis (1200 mm)." },
  { year: "2021", text: "Established clean room for thin film/DLC/nano-machining & optics fabrication." },
  { year: "2022", text: "Ventured into electro-optic systems for defense and aerospace." },
  { year: "2023", text: "Launched large-size RF coating & ITO line for transparent conductive layers." },
  { year: "2024", text: "Achieved 37 kW/cm² laser damage; appreciation from ISRO (1.2 m Trisonic Wind Tunnel, VSSC)." },
];

const RED = "#EF4343";
const BLUE = "#0B3A86";     // dark blue for text/icons
const BLUE_TEXT = "#0F2F6D"; // slightly softer blue for paragraph copy

export default function HistoryTimelineWhite() {
  return (
    <section className="relative w-full bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <h2
            className="font-semibold tracking-tight text-3xl sm:text-4xl lg:text-5xl"
            style={{ color: RED, fontFamily: "Clash" }}
          >
            History
          </h2>
          <p
            className="mt-3 text-base sm:text-lg"
            style={{ color: BLUE, fontFamily: "Clash" }}
          >
            Our Legacy of Precision and Innovation
          </p>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* crisp dashed baseline via SVG */}
            <svg
              viewBox="0 0 1200 2"
              preserveAspectRatio="none"
              className="w-full h-[2px] block"
              shapeRendering="crispEdges"
            >
              <line x1="0" y1="1" x2="1200" y2="1"
                    stroke={RED} strokeWidth="2" strokeDasharray="6 8" />
            </svg>

            {/* points + cards */}
            <div className="grid" style={{ gridTemplateColumns: `repeat(${ITEMS.length}, minmax(160px,1fr))` }}>
              {ITEMS.map((item, i) => {
                const above = i % 2 === 0;
                return (
                  <div key={item.year} className="relative">
                    {/* Dot on the line */}
                    <div className="absolute left-1/2 -translate-x-1/2 -top-3">
                      <span
                        className="block w-5 h-5 rounded-full ring-2"
                        style={{ ringColor: RED, backgroundColor: "white", boxShadow: `0 0 0 2px white inset` }}
                        aria-hidden
                      />
                    </div>

                    {/* small stem */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 ${above ? "top-[-2.25rem] h-8" : "top-2 h-8"} w-[2px]`}
                      style={{ background: RED }}
                    />

                    {/* Card */}
                    <div className={`${above ? "mb-20 -translate-y-full" : "mt-20"} px-3`}>
                      <div className="inline-flex items-center mb-2">
                        <span
                          className="inline-grid place-items-center w-16 h-16 rounded-full ring-2 font-semibold tracking-wide"
                          style={{ ringColor: RED, color: RED, backgroundColor: "white" }}
                        >
                          {item.year}
                        </span>
                      </div>
                      <p
                        className="text-[14px] leading-relaxed"
                        style={{ color: BLUE_TEXT }}
                      >
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet: vertical timeline */}
        <div className="lg:hidden">
          <div className="relative">
            {/* vertical dashed line */}
            <div className="absolute left-[18px] top-0 bottom-0">
              <svg
                viewBox="0 0 2 100"
                preserveAspectRatio="none"
                className="w-[2px] h-full block"
                shapeRendering="crispEdges"
              >
                <line x1="1" y1="0" x2="1" y2="100"
                      stroke={RED} strokeWidth="2" strokeDasharray="6 8" />
              </svg>
            </div>

            <ol className="pl-12 space-y-8">
              {ITEMS.map((item) => (
                <li key={item.year} className="relative">
                  {/* dot */}
                  <span
                    className="absolute left-[9px] top-[2px] w-5 h-5 rounded-full ring-2"
                    style={{ ringColor: RED, backgroundColor: "white", boxShadow: "0 0 0 2px white inset" }}
                    aria-hidden
                  />
                  {/* content */}
                  <div>
                    <span
                      className="inline-grid place-items-center w-14 h-14 rounded-full ring-2 font-semibold mb-2"
                      style={{ ringColor: RED, color: RED, backgroundColor: "white" }}
                    >
                      {item.year}
                    </span>
                    <p className="text-[14px] leading-relaxed" style={{ color: BLUE_TEXT }}>
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Closing note (optional) */}
        <div className="mt-12 sm:mt-16">
          <div className="rounded-2xl border border-[#E6EAF3] bg-white p-5 sm:p-6 lg:p-8">
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: BLUE_TEXT }}>
              <span className="text-2xl align-[-4px] mr-2" style={{ color: RED }}>“</span>
              Looking ahead, 2025 marks a new chapter for Optica as we venture
              into the manufacturing of aspheric lenses and large-size space-grade optics…
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
