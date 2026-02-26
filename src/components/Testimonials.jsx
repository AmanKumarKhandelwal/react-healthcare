import React from 'react';
import test1 from "../img/test-1.jpeg";
import test2 from "../img/test-2.jpeg";
import test3 from "../img/test-3.jpeg";

export const Testimonials = () => {
  // Healthcare-specific testimonials with real-world patient scenarios
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Surgery Patient",
      image: test1,
      text: "The doctors here saved my life. The level of care, compassion, and medical expertise I received during my surgery was absolutely unmatched. Highly recommended!"
    },
    {
      name: "David O'Connor",
      role: "Routine Care",
      image: test2,
      text: "From the moment I walked into the clinic, I felt welcomed and safe. The nursing staff is incredibly attentive, and my primary physician is simply the best."
    },
    {
      name: "Emily Chen",
      role: "Physical Therapy",
      image: test3,
      text: "I have been managing a chronic condition for years, and this healthcare team finally gave me the right treatment plan. I feel healthier and more active than ever."
    }
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 lg:px-24 bg-gray-50 overflow-hidden font-sans">

      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-[#1ca836] rounded-full opacity-5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="text-[#1ca836] font-bold tracking-[0.15em] text-sm uppercase mb-3">
              Patient Success Stories
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
              WHAT OUR PATIENTS SAY
            </h2>
          </div>
          <button className="bg-[#1ca836] hover:bg-green-700 text-white px-8 py-3.5 rounded-lg font-bold transition-all shadow-md hover:shadow-lg whitespace-nowrap transform hover:-translate-y-0.5">
            Book an Appointment
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="relative group h-[500px] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Background Patient Image */}
              <img
                src={item.image}
                alt={item.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Dark gradient overlay to ensure the image isn't too bright behind the card */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

              {/* Frosted Glass Text Box Over the Image */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-6 rounded-xl shadow-xl border-t-4 border-[#1ca836] transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">

                {/* Quote Icon */}
                <div className="absolute -top-5 right-6 bg-[#1ca836] p-2 rounded-full shadow-md">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                <div className="mb-3">
                  <h4 className="text-xl font-bold text-gray-900">
                    {item.name}
                  </h4>
                  <p className="text-sm font-semibold text-[#1ca836]">
                    {item.role}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-gray-600">
                  "{item.text}"
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;