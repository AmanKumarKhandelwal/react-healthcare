import React from 'react';

import {
  Stethoscope,
  Ambulance,
  Video,
  CalendarCheck,
  ShieldCheck,
  Microscope
} from 'lucide-react';
import featurebg from "../img/featurebg.jpeg";

const Features = () => {
  const features = [
    {
      title: "Qualified Doctors",
      icon: <Stethoscope className="w-8 h-8 text-white" strokeWidth={2} />,
      description: "Our facility is staffed with board-certified physicians and specialists dedicated to providing top-tier medical care."
    },
    {
      title: "Emergency Care",
      icon: <Ambulance className="w-8 h-8 text-white" strokeWidth={2} />,
      description: "We offer 24/7 emergency services with rapid response times to handle critical health situations when every second counts."
    },
    {
      title: "Online Consultations",
      icon: <Video className="w-8 h-8 text-white" strokeWidth={2} />,
      description: "Connect with our healthcare professionals from the comfort of your home through our secure telemedicine platform."
    },
    {
      title: "Easy Appointments",
      icon: <CalendarCheck className="w-8 h-8 text-white" strokeWidth={2} />,
      description: "Book your visits seamlessly using our advanced online scheduling system, designed to fit your busy lifestyle."
    },
    {
      title: "Certified Experts",
      icon: <ShieldCheck className="w-8 h-8 text-white" strokeWidth={2} />,
      description: "Rest assured knowing our clinic adheres to the highest national medical standards and safety certifications."
    },
    {
      title: "Modern Technology",
      icon: <Microscope className="w-8 h-8 text-white" strokeWidth={2} />,
      description: "We utilize state-of-the-art medical equipment and advanced diagnostic tools to ensure accurate and effective treatments."
    }
  ];

  return (
    <section
      className="relative py-28 bg-fixed bg-center bg-cover bg-no-repeat font-sans"
     style={{ backgroundImage: `url(${featurebg})` }}
    >
      {/* Premium Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 to-slate-800/95 z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header Section */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-[#1ca836]/10 text-[#1ca836] font-bold tracking-widest text-sm mb-4 uppercase border border-[#1ca836]/20">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-wide mb-6">
            Core Healthcare Features
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            We combine expert medical knowledge with compassionate care and advanced technology to ensure you receive the best treatment possible.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group border-b-4 border-transparent hover:border-[#1ca836]"
            >

              {/* Subtle background decoration on hover */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-[#1ca836]/5 rounded-full z-0 transform scale-0 group-hover:scale-150 transition-transform duration-500"></div>

              {/* Icon Container (Floating Effect) */}
              <div className="relative z-10 w-16 h-16 bg-[#1ca836] rounded-2xl flex items-center justify-center mb-6 shadow-md transform group-hover:rotate-6 transition-transform duration-300">
                {item.icon}
              </div>

              {/* Content Container */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-[15px]">
                  {item.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;