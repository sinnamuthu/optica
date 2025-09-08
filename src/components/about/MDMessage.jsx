import mdPortrait from "../../assets/about/md-portrait.png"; 

export default function MDMessage() {
  return (
    <section
      className="py-10 sm:py-12 md:py-16"
      
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="text-center text-[#EF4343] font-semibold
                     text-[28px] sm:text-[30px] md:text-[34px]"
          style={{ fontFamily: "Clash" }}
        >
          Our MD message
        </h2>
        <p
          className="text-center text-[#073A8D] mt-1 mb-8 sm:mb-10"
          style={{ fontFamily: "Clash" }}
        >
          Our Strength Lies in Our People
        </p>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">


         
          {/* Left: copy */}
          <div className="text-[#364274] text-[18px] md:text-[18px] font-medium leading-7"
            style={{ fontFamily: "Gilroy-m" }}>
            <p >
              At Optica, our people are our greatest strength. Backed by a
              passionate team of 150+ dedicated professionals, we thrive on a
              culture of trust, innovation, and continuous learning. We believe
              that it’s the commitment and enthusiasm of our team that truly
              drives our success.
            </p>
            <p >
              Operating from a state-of-the-art 60,000 sq. ft. facility, we are
              constantly investing in high-precision CNC optical machinery and
              advanced testing instruments to stay at the forefront of optical
              innovation. With R&amp;D at our core, we are continuously pushing
              boundaries to deliver excellence.
            </p>
            <p >
              We are proud to be recognized as a global leader in electro-optics
              and a one-stop solution for high-precision optics spanning the UV
              to IR spectrum. Our pursuit of excellence has been acknowledged
              through several prestigious honors:
            </p>

            <ul className="mt-2 space-y-3 text-[16px] sm:text-[18px]">
              <li className="font-medium text-[#1F2D5D]">
                • Defense Technology Spin-Off Award by the Hon’ble Prime Minister of India (2002)
              </li>
              <li className="font-medium text-[#1F2D5D]">
                • Appreciation Award by the Hon’ble Defense Minister (2020)
              </li>
              <li className="font-medium text-[#1F2D5D]">
                • Commendation from the Chairman of ISRO
              </li>
            </ul>
          </div>

          <div className="md:pl-4">
            <div className="relative  bg-transparent">
              <img
                src={mdPortrait}
                alt="Managing Director"
                className="w-full h-[420px] sm:h-[460px] md:h-[520px] object-contain"
              />

              
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-[#073A8D]/90 via-[#073A8D]/60 to-transparent">
               

              </div>
            </div>
          </div>
        </div>

      
      </div>
    </section>
  );
}
