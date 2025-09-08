import as9100Logo from "../../assets/about/as9100.png";  // ← replace
import iso9001Logo from "../../assets/about/iso9001.png"; // ← replace

export default function Certifications() {
  return (
    <section className="py-8 sm:py-10 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h3
         className="text-center text-[#EF4343] font-semibold
                     text-[28px] sm:text-[30px] md:text-[34px]"
          style={{ fontFamily: "Clash" }}
        >
          We also proudly hold globally recognized quality certifications
        </h3>

        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 gap-1 max-w-2xl">
                      <img src={as9100Logo} alt="AS9100 Certified" className="h-auto sm:h-auto w-auto object-cover" />
                                  <img src={iso9001Logo} alt="ISO 9001 Certified" className="h-auto sm:h-auto w-auto object-cover" />


         
        </div>

        <h4
          className="mt-6 text-center text-[#073A8D] font-semibold text-[18px] sm:text-[20px]"
          style={{ fontFamily: "Clash" }}
        >

            We pride ourselves on delivering high performance, excellent customer support, quality   
            products, value-added designs, and cost-effective volume manufacturing.
        </h4>
      </div>
    </section>
  );
}
