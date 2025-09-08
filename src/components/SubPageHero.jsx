// src/components/SubPageHero.jsx
export default function SubPageHero({ children }) {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(rgba(7, 58, 141, 0.8), rgba(7, 58, 141, 0.8))",
          opacity: 0.7, // background opacity only
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-18 sm:py-16 lg:py-20 text-white">
        {children}
      </div>
    </section>
  );
}
