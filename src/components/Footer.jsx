import React from 'react';
import logo from "../img/logo.png";
import cta from "../img/cta.jpeg";

function Footer() {
  return (
    <div className="font-sans">
      {/* 1. CTA Banner Section - Healthcare Focus */}
      <div className="relative bg-[#0f172a] py-20 px-6 md:px-12 overflow-hidden">
        {/* Medical Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={cta}
            alt="Medical Professional"
            className="w-full h-full object-cover opacity-30"
          />
          {/* Deep blue gradient for a medical, trustworthy feel */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              Ready to experience a better way to recover?
            </h2>
            <p className="text-gray-300 mt-4 text-lg">Schedule your consultation with our specialists today.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#22a938] hover:bg-green-700 text-white font-bold py-4 px-10 rounded-lg shadow-lg transition-all duration-300 whitespace-nowrap">
              Book Appointment
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Content */}
      <footer className="bg-white text-gray-800 pt-16 pb-12 px-6 md:px-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Column 1: Logo & Mission */}
          <div className="flex flex-col items-start col-span-1 md:col-span-1">
            <div className="mb-6">
              <img
                src={logo}
                alt="Healthcare Logo"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed italic">
              "Where the care is crafted for you, and the kindness comes from the heart."
            </p>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-xs text-blue-800 font-bold uppercase tracking-wider mb-1">Emergency 24/7</p>
              <p className="text-xl font-black text-blue-900">+1 (305) 912-9260</p>
            </div>
          </div>

          {/* Column 2: Patient Services */}
          <div className="md:pl-10">
            <h4 className="text-gray-900 font-bold text-lg mb-8 border-b-2 border-[#22a938] w-fit">Services</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-[#22a938] transition-colors">Primary Care</a></li>
              <li><a href="#" className="hover:text-[#22a938] transition-colors">Cardiology</a></li>
              <li><a href="#" className="hover:text-[#22a938] transition-colors">Neurology</a></li>
              <li><a href="#" className="hover:text-[#22a938] transition-colors">Pediatrics</a></li>
              <li><a href="#" className="hover:text-[#22a938] transition-colors">Laboratory Tests</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="md:pl-10">
            <h4 className="text-gray-900 font-bold text-lg mb-8 border-b-2 border-[#22a938] w-fit">Patient Info</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-[#22a938] transition-colors">Find a Doctor</a></li>
              <li><a href="#" className="hover:text-[#22a938] transition-colors">Book Consultation</a></li>
              <li><a href="#" className="hover:text-[#22a938] transition-colors">Health Insurance</a></li>
              <li><a href="#" className="hover:text-[#22a938] transition-colors">Patient Portal</a></li>
              <li><a href="#" className="hover:text-[#22a938] transition-colors">Medical Records</a></li>
            </ul>
          </div>

          {/* Column 4: Location & Social */}
          <div>
            <h4 className="text-gray-900 font-bold text-lg mb-8 border-b-2 border-[#22a938] w-fit">Visit Us</h4>
            <div className="space-y-6 text-gray-600 text-sm">
              <div>
                <p className="font-bold text-gray-900">Main Hospital</p>
                <p>123 Medical Center Way, Suite 100<br />Miami, FL 33101</p>
              </div>
              <div>
                <p className="font-bold text-gray-900">Email Inquiries</p>
                <a href="mailto:care@healthcare.com" className="hover:text-[#22a938]">care@healthcare.com</a>
              </div>

              <div className="pt-2">
                <div className="flex space-x-3">
                  {/* Social Icons with medical green hover */}
                  {['twitter', 'facebook', 'instagram'].map((social) => (
                    <a key={social} href="#" className="bg-gray-100 p-2.5 rounded-full hover:bg-[#22a938] hover:text-white transition-all text-gray-600">
                      <span className="sr-only">{social}</span>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        {social === 'twitter' && <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>}
                        {social === 'facebook' && <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>}
                        {social === 'instagram' && <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>}
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* 3. Bottom Copyright Bar - Soft Blue */}
      <div className="bg-[#f8fafc] py-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; 2026 Easy HealthCare By Aman. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a  className="hover:underline">Privacy Policy</a>
            <a  className="hover:underline">Terms of Service</a>
            <a  className="hover:underline">Cookie Policy</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;