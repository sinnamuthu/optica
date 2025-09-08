// src/pages/Contact.tsx
import Head from "../components/Head";
import Footer from "../components/Footer";
import StickyFooterCTA from "../components/StickyFooterCTA";
import ContactForm from "../components/contact/ContactForm"; // 👈 add this
import homeBg from "../assets/home-bg.png";
import About from "../components/About";
import Expertise from "../components/Expert";
import CoreValues from "../components/CoreValue";


export default function Contact() { // 👈 PascalCase
  return (
    <div
      style={{ backgroundImage: `url(${homeBg})` }}
      className="bg-fixed bg-center bg-cover bg-no-repeat min-h-screen flex flex-col"
    >
      <Head />
      <About />
      <CoreValues />
      
     <Expertise />

      <main className="flex-1">
        <section className="py-10 md:py-16">
          <div className="container mx-auto px-4">
            {/* Form card */}
            <div className="max-w-3xl mx-auto bg-white/95 backdrop-blur rounded-2xl shadow-xl p-6 md:p-8">
              <h1 className="text-3xl font-semibold tracking-tight mb-2">Contact Us</h1>
              <p className="text-gray-600 mb-6">
                Have a question or project? Send us a message and we’ll reply within 1 business day.
              </p>

              <ContactForm /> 
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyFooterCTA />
    </div>
  );
}
