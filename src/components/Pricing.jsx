import React, { useState } from 'react';

export const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  // Reusable Medical Check Icon
  const MedicalCheckIcon = ({ isPrimary }) => (
    <svg 
      className={`w-5 h-5 mr-3 flex-shrink-0 ${isPrimary ? 'text-teal-600' : 'text-blue-500'}`} 
      fill="currentColor" 
      viewBox="0 0 20 20"
    >
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto font-sans bg-slate-50">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="text-teal-600 font-semibold tracking-widest uppercase text-sm">Transparent Care</span>
        <h1 className="text-5xl font-extrabold tracking-tight mt-2 mb-4">
          <span className="text-slate-900">Health </span>
          <span className="text-blue-600">Coverage Plans</span>
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          Flexible healthcare solutions designed for individuals and families. Get access to top-rated specialists and 24/7 virtual care.
        </p>
      </div>

      {/* Toggle Section */}
      <div className="flex flex-col items-center justify-center mb-16">
        <div className="bg-slate-200 rounded-full p-1 inline-flex items-center border border-slate-300">
          <button 
            onClick={() => setIsAnnual(false)}
            className={`py-2.5 px-10 rounded-full text-sm font-bold transition-all duration-300 ${!isAnnual ? 'bg-white text-blue-700 shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Monthly
          </button>
          <button 
            onClick={() => setIsAnnual(true)}
            className={`py-2.5 px-10 rounded-full text-sm font-bold transition-all duration-300 ${isAnnual ? 'bg-white text-blue-700 shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Annually
          </button>
        </div>
        <div className="mt-3 flex items-center space-x-2">
            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Save 20%</span>
            <p className="text-slate-500 text-xs font-medium italic">on all yearly health commitments</p>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start max-w-6xl mx-auto">
        
        {/* Basic Plan */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col h-full lg:mt-6 hover:shadow-md transition-shadow">
          <div className="mb-6">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 text-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900">Basic Care</h3>
            <p className="text-slate-400 text-sm mt-1">Essential coverage for individuals</p>
          </div>
          <div className="mb-8">
            <span className="text-4xl font-extrabold text-slate-900">${isAnnual ? '39' : '49'}</span>
            <span className="text-slate-500 font-medium">/mo</span>
          </div>
          <ul className="space-y-4 mb-8 flex-grow">
            <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon /> 24/7 Virtual Urgent Care</li>
            <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon /> Basic Laboratory Tests</li>
            <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon /> Annual Wellness Check</li>
            <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon /> Prescription Discounts</li>
          </ul>
          <button className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold py-3 rounded-xl transition-all mt-auto">
            Choose Individual
          </button>
        </div>

        {/* Premium Family Plan (Highlighted) */}
        <div className="relative bg-gradient-to-b from-blue-600 to-blue-800 rounded-[2.5rem] p-1 shadow-2xl transform lg:-translate-y-4 flex flex-col h-full group">
          <div className="text-center text-white text-[10px] font-black uppercase tracking-[0.2em] py-3">
             Recommended for Families
          </div>
          <div className="bg-white rounded-[2.1rem] p-8 flex flex-col h-full">
            <div className="mb-6">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-4 text-teal-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Family Plus</h3>
              <p className="text-slate-400 text-sm mt-1">Up to 4 family members</p>
            </div>
            <div className="mb-8 flex items-end">
              <span className="text-5xl font-black text-slate-900 mr-1">${isAnnual ? '85' : '99'}</span>
              <span className="text-slate-500 font-medium pb-1">/mo</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center text-slate-900 text-sm font-semibold">
                <MedicalCheckIcon isPrimary /> Everything in Basic +
              </li>
              <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon isPrimary /> Pediatric Specialist Access</li>
              <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon isPrimary /> In-Home Nursing (2/mo)</li>
              <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon isPrimary /> Mental Health Counseling</li>
              <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon isPrimary /> Dental & Vision Coverage</li>
            </ul>
            <div className="mt-auto">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all">
                Activate Family Plan
              </button>
            </div>
          </div>
        </div>

        {/* Enterprise Plan */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col h-full lg:mt-6 hover:shadow-md transition-shadow">
          <div className="mb-6">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4 text-slate-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900">Corporate</h3>
            <p className="text-slate-400 text-sm mt-1">For organizations & teams</p>
          </div>
          <div className="mb-8 flex items-end">
            <span className="text-4xl font-extrabold text-slate-900">Custom</span>
          </div>
          <ul className="space-y-4 mb-8 flex-grow">
            <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon /> Custom Provider Network</li>
            <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon /> Dedicated Health Manager</li>
            <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon /> On-site Flu Clinics</li>
            <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon /> Claims Management</li>
            <li className="flex items-center text-slate-600 text-sm"><MedicalCheckIcon /> Wellness Workshops</li>
          </ul>
          <button className="w-full bg-slate-900 hover:bg-black text-white font-bold py-3 rounded-xl transition-colors mt-auto">
            Contact Enterprise
          </button>
        </div>

      </div>

      {/* Trust Footer */}
      <div className="mt-16 text-center">
          <p className="text-slate-400 text-sm flex items-center justify-center">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
            HIPAA Compliant & Secure Data Encryption
          </p>
      </div>
    </section>
  );
};