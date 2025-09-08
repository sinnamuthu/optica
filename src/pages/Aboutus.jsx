import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyFooterCTA from "../components/StickyFooterCTA";

import AboutMDHero from "../components/about/AboutMDHero";
import MDMessage from "../components/about/MDMessage";
import Certifications from "../components/about/Certifications";
// import MDVideo from "../components/about/MDVideo";

import homeBg from "../assets/home-bg.png";

export default function Aboutus() {
  return (
    <div
      style={{ backgroundImage: `url(${homeBg})` }}
      className="bg-fixed bg-center bg-cover bg-no-repeat min-h-screen"
    >
      <Header />

      <main>
        <AboutMDHero />
        <MDMessage />
        <Certifications />
        {/* <MDVideo /> */}
      </main>

      <Footer />
      <StickyFooterCTA />
    </div>
  );
}
