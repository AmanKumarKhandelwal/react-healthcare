import React from 'react';
import logo from "../img/logo.png";
import aboutmain from "../img/aboutmain.jpeg";
import aboutsmall from "../img/aboutsmall.jpeg";

export const About = () => {
  const features = [
    "24/7 Call Services Available",
    "Leading Healthcare Solutions", 
    "Great Skilled Doctors",        
    "Personalized Medical Plans",   
    "Expert Medical Team",          
    "Advanced Care Technology",     
    "Reasonable Treatment Price",   
    "Comprehensive Services",
  ];

  return (
    <section className="py-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto bg-white font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Images */}
        <div className="relative">
          {/* Main Background Image - Doctor/Patient Consultation */}
          <div className="w-11/12 h-[500px] rounded-lg overflow-hidden shadow-md">
            <img 
              src={aboutmain} 
              alt="Medical Professional with Patient" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Overlapping Small Image (Left) - Hospital Setting / Technology */}
          <div className="absolute top-1/2 -left-4 md:-left-10 transform -translate-y-1/2 w-1/2 h-56 rounded-lg overflow-hidden border-[6px] border-white shadow-xl bg-gray-100">
            <img 
              src={aboutsmall} 
              alt="Healthcare Setting" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom Right Logo Badge */}
          <div className="absolute bottom-10 right-4 bg-white p-4 rounded-sm shadow-xl w-24 h-24 flex items-center justify-center border-b-4 border-blue-600">
             <div className="text-blue-600">
                <img 
                  src={logo} 
                  alt="Company Logo" 
                  className="h-12 md:h-14 w-auto object-contain" 
                />
             </div>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col space-y-6">
          <span className="text-[#1ca836] font-bold tracking-widest text-sm uppercase">
            Easy HealthCare
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            ABOUT US
          </h2>

          {/* Description with Blue Left Border */}
          <div className="border-l-4 border-blue-600 pl-6 py-1">
            <p className="text-gray-500 leading-relaxed text-sm md:text-base">
              We are dedicated to providing the highest quality healthcare with compassion, respect, 
              and advanced medical expertise. Our team of experienced professionals works tirelessly 
              to ensure your health and well-being are always our top priority.
            </p>
          </div>

          {/* Features List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-4 py-4">
            {features.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="bg-blue-600 rounded-full p-1.5 flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 text-sm font-semibold">{item}</span>
              </div>
            ))}
          </div>

          {/* Reviews and Button Footer */}
          <div className="flex flex-wrap items-center gap-8 pt-4">
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <img
                    key={i}
                    className="w-12 h-12 rounded-full border-2 border-white object-cover shadow-sm bg-gray-200"
                    src={`https://i.pravatar.cc/150?u=${i + 15}`} 
                    alt={`Reviewer ${i}`}
                  />
                ))}
              </div>
              <div>
                <p className="text-xl font-bold text-gray-800">1500+</p>
                <p className="text-blue-600 text-sm font-semibold">Active Patients</p>
              </div>
            </div>

            <button className="bg-[#1ca836] text-white px-8 py-3.5 rounded font-bold hover:bg-green-700 transition-colors shadow-md">
              Contact Us
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}