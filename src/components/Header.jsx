import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../img/logo.png";

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white z-50 py-4 px-6 md:px-12 lg:px-20 flex justify-between items-center shadow-sm relative">
      
      {/* Logo Section */}
      <Link to="/" className="flex items-center flex-shrink-0">
        <img 
          src={logo} 
          alt="Company Logo" 
          className="h-12 md:h-14 w-auto object-contain" 
        />
      </Link>

      {/* Desktop Navigation & CTA Button */}
      <div className="hidden md:flex items-center space-x-10">
        <ul className="flex space-x-8 font-medium text-gray-700">
          <li>
            <Link to="/" className="hover:text-[#18a032] transition-colors duration-200">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-[#18a032] transition-colors duration-200">
              About
            </Link>
          </li>
          <li>
            <Link to="/feature" className="hover:text-[#18a032] transition-colors duration-200">
              Feature
            </Link>
          </li>
          <li>
            <Link to="/pricing" className="hover:text-[#18a032] transition-colors duration-200">
              Pricing
            </Link>
          </li>
        </ul>

        {/* CTA Button */}
        <Link 
          to="/contact" 
          className="bg-[#1ca836] hover:bg-green-700 text-white px-7 py-2.5 rounded-lg font-medium transition-colors duration-300"
        >
          Contact Us
        </Link>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="md:hidden text-gray-700 hover:text-[#1ca836] focus:outline-none"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
        </svg>
      </button>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 flex flex-col items-center py-6 space-y-4 md:hidden z-50">
          <Link to="/" className="text-gray-700 font-medium hover:text-[#18a032]" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" className="text-gray-700 font-medium hover:text-[#18a032]" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link to="/feature" className="text-gray-700 font-medium hover:text-[#18a032]" onClick={() => setIsMobileMenuOpen(false)}>Feature</Link>
          <Link to="/pricing" className="text-gray-700 font-medium hover:text-[#18a032]" onClick={() => setIsMobileMenuOpen(false)}>Pricing</Link>
          <Link 
            to="/contact" 
            className="bg-[#1ca836] hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact Us
          </Link>
        </div>
      )}

    </nav>
  );
}

export default Header;