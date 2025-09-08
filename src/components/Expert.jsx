import { useLayoutEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import spec from "../assets/spec.png";
import print from "../assets/print.png";
import proto from "../assets/proto.png";
import support from "../assets/support.png";
import research from "../assets/research.png";

gsap.registerPlugin(ScrollTrigger);

const expertiseList = [
  { title: "Build-To-Specification Capabilities", icon: spec },
  { title: "Build-To-Print Services", icon: print },
  { title: "Prototyping Expertise", icon: proto },
  { title: "Production Support", icon: support },
  { title: "Research Partnership", icon: research },
];

export default function Expertise() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const sliderRef  = useRef(null);

  // Arrow buttons: scroll exactly one card
  const scrollByCard = useCallback((dir = 1) => {
    const el = sliderRef.current;
    if (!el) return;
    const card = el.querySelector(".expert-slide");
    const gap = parseInt(getComputedStyle(el).getPropertyValue("--gap") || "32", 10);
    const width = card ? card.getBoundingClientRect().width : el.clientWidth;
    el.scrollBy({ left: dir * (width + gap), behavior: "smooth" });
  }, []);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Initial positions (small offset for quick, smooth travel)
      const resetPos = () => {
        gsap.set(headingRef.current, { xPercent: 14, force3D: true });
        gsap.set(".expert-card",    { xPercent: -12, force3D: true });
      };
      resetPos();

      // Smooth + fast tweens (paused until triggered)
      const headingIn = gsap.to(headingRef.current, {
        xPercent: 0,
        duration: 0.55,
        ease: "expo.out",
        force3D: true,
        overwrite: "auto",
        paused: true,
      });

      const cardsIn = gsap.to(".expert-card", {
        xPercent: 0,
        duration: 0.6,
        ease: "expo.out",
        stagger: 0.08,
        force3D: true,
        overwrite: "auto",
        paused: true,
      });

      // Trigger on every entry; reset on leave for consistent replays
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 82%",
        onEnter: () => { headingIn.restart(true); cardsIn.restart(true); },
        onEnterBack: () => { headingIn.restart(true); cardsIn.restart(true); },
        onLeave: resetPos,
        onLeaveBack: resetPos,
        invalidateOnRefresh: true,
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        bg-transparent overflow-x-clip
        pt-10 md:pt-14 lg:pt-18
        pb-12 md:pb-16 lg:pb-22
        px-3 sm:px-4 md:px-6 lg:px-25
      "
    >
      <div className="container mx-auto px-4">
        <h2
          ref={headingRef}
          className="text-center mb-8 md:mb-10 text-[#EF4343]
                     text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] font-semibold"
          style={{ fontFamily: "Clash" }}
        >
          Our Expertise
        </h2>

        {/* MOBILE/TABLET: slider */}
        <div className="relative lg:hidden">
          {/* Arrow controls */}
          <div className="absolute inset-y-0 left-0 right-0 pointer-events-none">
            <div className="flex justify-between h-full items-center">
              <button
                aria-label="Previous"
                onClick={() => scrollByCard(-1)}
                className="pointer-events-auto rounded-full bg-white/85 shadow
                           h-9 w-9 md:h-10 md:w-10 text-[#063789]"
              >
                ‹
              </button>
              <button
                aria-label="Next"
                onClick={() => scrollByCard(1)}
                className="pointer-events-auto rounded-full bg-white/85 shadow
                           h-9 w-9 md:h-10 md:w-10 text-[#063789]"
              >
                ›
              </button>
            </div>
          </div>

          {/* Scroll-snap slider */}
          <div
            ref={sliderRef}
            className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 pr-3 gap-8 sm:gap-8 md:gap-8"
            style={{
              ["--gap"]: "32",
              WebkitOverflowScrolling: "touch",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              scrollPaddingLeft: "12px",
              scrollPaddingRight: "28px",
              overscrollBehaviorX: "contain",
            }}
          >
            {expertiseList.map((item, index) => (
              <div
                key={index}
                className="
                  expert-card expert-slide snap-center
                  min-w-full
                  sm:min-w-[70%]
                  md:min-w-[54%]
                  bg-[#3463B0]/95 text-white rounded relative
                  pl-5 pr-5 pb-8 pt-5
                  flex flex-col items-start
                  transition-all duration-300 ease-out
                  transform-gpu will-change-transform
                  hover:-translate-y-3 hover:opacity-100
                  hover:shadow-xl hover:shadow-[#06378933]
                  group
                "
                style={{ fontFamily: "clash", scrollSnapStop: "always", backfaceVisibility: "hidden" }}
              >
                {/* glow ring on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded
                             opacity-0 group-hover:opacity-100 transition-opacity duration-300
                             ring-1 ring-white/10"
                />
                <img
                  src={item.icon}
                  alt={item.title}
                  width={64}
                  height={64}
                  className="w-16 h-16 mb-4 transform transition-transform duration-[700ms] ease-out group-hover:translate-y-[-2px] group-hover:scale-110"
                />
                <h3 className="text-[19px] sm:text-[20px] md:text-[21px] leading-tight font-medium transition-all duration-300 ease-out group-hover:translate-y-[-2px] group-hover:opacity-100">
                  {item.title}
                </h3>
              </div>
            ))}
            {/* Tail spacer so LAST slide can center on mobile */}
            <div
              aria-hidden
              className="snap-end shrink-0
                         min-w-[50%] sm:min-w-[30%] md:min-w-[24%]"
              style={{ scrollSnapStop: "always" }}
            />
          </div>
        </div>

        {/* DESKTOP: grid */}
        <div className="hidden lg:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {expertiseList.map((item, index) => (
            <div
              key={index}
              className="
                expert-card bg-[#3463B0]/95 text-white rounded relative
                pl-5 pr-5 pb-8 pt-5
                flex flex-col items-start
                transition-all duration-300 ease-out
                transform-gpu will-change-transform
                hover:-translate-y-3 hover:opacity-100
                hover:shadow-xl hover:shadow-[#06378933]
                group
              "
              style={{ fontFamily: "clash", backfaceVisibility: "hidden" }}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded
                           opacity-0 group-hover:opacity-100 transition-opacity duration-300
                           ring-1 ring-white/10"
              />
              <img
                src={item.icon}
                alt={item.title}
                width={64}
                height={64}
                className="w-16 h-16 mb-4 transform transition-transform duration-[700ms] ease-out group-hover:translate-y-[-2px] group-hover:scale-110"
              />
              <h3 className="text-[21px] leading-tight font-medium transition-all duration-300 ease-out group-hover:translate-y-[-2px] group-hover:opacity-100">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* hide scrollbar for WebKit */}
      <style>{`.container .flex::-webkit-scrollbar{display:none;}`}</style>
    </section>
  );
}
