import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroVideo from "../assets/optica-vd.mp4";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      [titleRef.current, btnRef.current],
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative overflow-hidden text-white text-center
        flex items-center justify-center
        h-[45vh] sm:h-[40vh] md:h-[68vh] lg:h-[80vh]
        px-4
      "
    >
      {/* 🎬 Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Optional overlay for contrast (keep transparent if not needed) */}
      <div className="absolute inset-0 z-10"></div>
      {/* Example if you want a subtle dark layer: */}
      {/* <div className="absolute inset-0 bg-black/30 z-10" /> */}

      {/* 💬 Content */}
      <div className="relative z-20  md:pt-60 sm:pt-10 flex flex-col items-center max-w-7xl mx-auto ">
        <h1
          ref={titleRef}
          className="font-bold leading-tight"
          style={{ fontFamily: "Clash" }}
        >
          <span className="block text-[22px] sm:text-[26px] md:text-[34px] lg:text-[40px]">
            40+ Years of Innovation in Optics & Electro-Optics Systems
          </span>
        </h1>

        <button
          ref={btnRef}
          style={{ fontFamily: "Clash" }}
          className="
            mt-6 sm:mt-7 md:mt-8
            bg-[#EF4343] hover:bg-red-700
            px-5 py-2.5 sm:px-6 sm:py-3 md:px-7 md:py-3
            text-[15px] sm:text-[16px] md:text-[18px]
            rounded-sm text-white transition-all
          "
        >
          Explore Our Solutions
        </button>
      </div>
    </section>
  );
}
