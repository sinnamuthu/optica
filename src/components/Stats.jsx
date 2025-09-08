import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import calIcon from "../assets/icons/cale.png";
import usersIcon from "../assets/icons/grpp.png";
import plantIcon from "../assets/icons/sqr.png";

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const sectionRef = useRef(null);
  const yearsRef   = useRef(null);
  const empRef     = useRef(null);
  const sqftRef    = useRef(null);

  // count helper — uses an internal object so GSAP can tween a numeric value smoothly
  const countTo = (el, endValue, { suffix = "", duration = 1.8, ease = "power2.out" } = {}) => {
    if (!el) return;

    // kill any previous tween that might be updating this element
    gsap.killTweensOf(el);

    // reset display before starting
    el.textContent = `0${suffix}`;

    // drive the animation via a proxy object and write to el onUpdate
    const proxy = { val: 0 };
    const tween = gsap.to(proxy, {
      val: endValue,
      duration,
      ease,
      onUpdate: () => {
        el.textContent = `${Math.floor(proxy.val)}${suffix}`;
      },
    });

    // tag this tween on the element so we can kill it later if needed
    el._counterTween = tween;
  };

  const resetCounter = (el, { suffix = "" } = {}) => {
    if (!el) return;
    // stop any running tween and reset visuals
    if (el._counterTween) {
      el._counterTween.kill();
      el._counterTween = null;
    }
    el.textContent = `0${suffix}`;
  };

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const runAll = () => {
        countTo(yearsRef.current, 40,  { suffix: "+", duration: 1.2 });
        countTo(empRef.current,   150, { suffix: "+", duration: 1.4 });
        countTo(sqftRef.current,   60, { suffix: "K", duration: 1.6 });
      };

      const resetAll = () => {
        resetCounter(yearsRef.current, { suffix: "+" });
        resetCounter(empRef.current,   { suffix: "+" });
        resetCounter(sqftRef.current,  { suffix: "K" });
      };

      // Trigger every time the section enters the viewport; reset when leaving back past the top.
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        end: "bottom 25%",
        onEnter: runAll,
        onEnterBack: runAll,      // re-run when scrolling back up
        onLeaveBack: resetAll,    // reset when section leaves upward
        onLeave: resetAll,        // optional: also reset when leaving downward
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const Item = ({ icon, numberRef, caption, iconWide = false }) => (
    <div className="flex flex-col items-center text-center" style={{ fontFamily: "clash" }}>
      <div className="flex items-start gap-3 leading-none">
        <img
          src={icon}
          alt=""
          className={`${iconWide ? "h-10 sm:h-12 md:h-12 w-auto" : "h-10 sm:h-12 md:h-12 w-10 sm:w-12 md:w-12"} translate-y-[2px]`}
        />
        <span
          ref={numberRef}
          className="
            text-[#073A8D] font-semibold md:font-medium leading-none tabular-nums
            text-[34px] sm:text-[36px] md:text-[44px] lg:text-[52px]
            will-change-transform
          "
        >
          0
        </span>
      </div>

      <p
        className="
          mt-3 text-[#073A8D] font-medium leading-tight
          text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px]
        "
      >
        {caption}
      </p>
    </div>
  );

  return (
    <section ref={sectionRef} className="bg-transparent pt-10 pb-20">
      <div className="container mx-auto px-4 max-w-[1560px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <Item icon={calIcon}   numberRef={yearsRef} caption="Years of expertise" />
          <Item icon={usersIcon} numberRef={empRef}   caption="Employees" iconWide />
          <Item icon={plantIcon} numberRef={sqftRef}  caption="Square feet" />
        </div>
      </div>
    </section>
  );
}
