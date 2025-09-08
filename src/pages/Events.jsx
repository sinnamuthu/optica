import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyFooterCTA from "../components/StickyFooterCTA";
// Reusable background component
import SubPageHero from "../components/SubPageHero"; 

import MDMessage from "../components/about/MDMessage";
import Certifications from "../components/about/Certifications";
import HistoryTimeline from "../components/HistoryTimeline";

// import MDVideo from "../components/about/MDVideo";

import homeBg from "../assets/home-bg.png";

export const Events = () => {
  return (
    <div
      style={{ backgroundImage: `url(${homeBg})` }}
          className="bg-fixed bg-center bg-cover bg-no-repeat min-h-screen"
    
    >
    <Header />


   <main>
       <SubPageHero>
      <h1  className="text-[#EF4343] font-semibold leading-[1.1]
                           text-[30px] sm:text-[38px] md:text-[48px] lg:text-[56px]"
                style={{ fontFamily: "Clash" }}   >
                   About Us - Events & Engagements 
                </h1>
      < p     className="mt-3 text-white text-[18px] sm:text-[25px]"
                style={{ fontFamily: "Clash" }}  
      > Connecting minds, sharing insights, driving innovation </p>
    </SubPageHero>
          <HistoryTimeline />

    </main>
    
            <MDMessage />
            <Certifications />
              <Footer />
                  <StickyFooterCTA />
    </div>

  )
}
