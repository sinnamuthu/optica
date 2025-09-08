import mdHeroBg from "../../assets/about/md-hero-bg.png";

export default function AboutMDHero() {
  return (
   <section className="relative overflow-hidden">
  {/* Background color with 80% opacity */}
  <div
    className="absolute inset-0"
    style={{
      background: " #364274", // pure color
      opacity: 10// only background gets opacity
    }}
  />

  {/* Content (not affected by opacity) */}
  <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-18 sm:py-16 lg:py-20 text-white">
    <p className="text-white/90 text-[18px] sm:text-[20px] mb-2" style={{ fontFamily: "Clash" }}>
      From
    </p>
    <h1
      className="text-[#EF4343] font-semibold leading-[1.1]
                 text-[30px] sm:text-[38px] md:text-[48px] lg:text-[56px]"
      style={{ fontFamily: "Clash" }}
    >
      The Managing Director
    </h1>
    <p
      className="mt-3 text-white/90 text-[16px] sm:text-[18px]"
      style={{ fontFamily: "Clash" }}
    >
      Sharing our vision, values, and roadmap for the future
    </p>
  </div>
</section>


  );
}
