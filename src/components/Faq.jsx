import React, { useState } from 'react';
import patientmain from "../img/patientmain.jpeg";
import patientsmall from "../img/patientsmall.jpeg";
import test1 from "../img/test-1.jpeg";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      id: "01.",
      question: "WHAT SHOULD I BRING TO MY FIRST APPOINTMENT?",
      answer: "Please bring your valid photo ID, current health insurance card, a list of any medications you are currently taking, and your past medical records if available."
    },
    {
      id: "02.",
      question: "HOW CAN I GET MY TEST RESULTS?",
      answer: "Your test results will be securely uploaded to our online patient portal. You will receive an email or SMS notification once they are ready to view and discuss with your doctor."
    },
    {
      id: "03.",
      question: "DO YOU ACCEPT MY HEALTH INSURANCE?",
      answer: "We accept most major health insurance plans, including Medicare. Our billing department will help you verify your coverage and explain any out-of-pocket costs before your treatment."
    }
  ];

  return (
    <section className="bg-[#0f172a] py-20 px-6 md:px-12 lg:px-24 min-h-screen flex items-center justify-center overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

        {/* Left Side: Accordion */}
        <div className="flex flex-col space-y-8 z-10 w-full self-center">
          <div>
            <span className="text-[#1ca836] font-bold tracking-[0.15em] text-sm uppercase mb-3 block">
              Common Questions
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              ADVANCED MEDICAL <br />
              <span className="text-[#1ca836]">CARE & SUPPORT</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`transition-all duration-500 rounded-lg overflow-hidden border ${
                    isOpen ? 'bg-white border-transparent shadow-2xl' : 'bg-transparent border-gray-700'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                  >
                    <div className="flex items-center space-x-4">
                      <span className={`font-bold text-lg ${isOpen ? 'text-[#1ca836]' : 'text-[#1ca836]/70'}`}>
                        {faq.id}
                      </span>
                      <span className={`text-sm font-bold tracking-wide uppercase ${isOpen ? 'text-gray-900' : 'text-white'}`}>
                        {faq.question}
                      </span>
                    </div>
                    <svg
                      className={`w-6 h-6 flex-shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-180 text-[#1ca836]' : 'text-[#1ca836]/70'}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Anti-Blink Solution: CSS Grid transition */}
                  <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <div className="px-5 pb-6 ml-12">
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium border-t border-gray-100 pt-3">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Stable Collage */}
        <div className="relative h-[550px] w-full mt-12 lg:mt-0 flex-shrink-0 hidden lg:block">
          <div className="absolute top-0 right-0 w-2/3 h-64 rounded-2xl overflow-hidden shadow-2xl z-10">
            <img src={patientsmall} alt="Facility" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-1/4 left-0 w-[55%] h-72 rounded-2xl overflow-hidden shadow-2xl z-20 border-[6px] border-[#0f172a]">
            <img src={patientmain} alt="Doctor" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 w-[65%] h-48 rounded-2xl overflow-hidden shadow-2xl z-30 border-[6px] border-[#0f172a]">
            <img src={test1} alt="Team" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#1ca836] rounded-full opacity-20 blur-3xl pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default Faq;