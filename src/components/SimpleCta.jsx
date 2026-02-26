import React from 'react';
import cta from "../img/cta.jpeg";

export const SimpleCta = () => {
  return (
    <section 
      className="relative w-full py-16 px-6 md:px-12 lg:px-24 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${cta})` }}
     
    >
      {/* Simple Dark Overlay so the white text is easy to read */}
      <div className="absolute inset-0 bg-slate-900/80"></div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* CTA Text */}
        <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-center md:text-left">
          Need Any HealthCare Consultancy?
        </h2>

        {/* CTA Button */}
        <button className="bg-[#1ca836] hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg whitespace-nowrap">
          Contact Us
        </button>

      </div>
    </section>
  );
};