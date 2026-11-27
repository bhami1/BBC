// src/components/Navbar.tsx

import React, { useState } from 'react';
import { Link } from 'react-scroll';
import reactlogo from '../assets/bbclogo2.png';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Define nav links corresponding to homepage sections
  const navLinks = [
    { to: "about", text: "About us" },
    { to: "events", text: "Events" },
    { to: "past-events", text: "Gallery" },
    { to: "team", text: "Our Team" },
  ];

  return (
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto h-16 bg-white/95 backdrop-blur-md shadow-lg shadow-black/5 border border-gray-100 flex justify-between items-center px-4 md:px-6 rounded-full w-full max-w-4xl transition-all duration-300">
        {/* Logo & Title */}
        <Link to="hero" smooth={true} duration={500} className="flex items-center gap-3 pr-4 cursor-pointer">
          <img src={reactlogo} alt="BBC Logo" className="h-10 hover:scale-105 transition-transform duration-300" />
          <span className="font-outfit font-extrabold text-gray-900 tracking-tight hidden sm:inline-block">
            CET BBC
          </span>
        </Link>

        {/* Desktop Menu Links */}
        <ul className="hidden md:flex space-x-6 text-gray-700 font-jakarta text-sm font-semibold items-center">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              spy={true}
              offset={-50}
              activeClass="text-blue-600 font-bold"
              className="cursor-pointer hover:text-blue-600 transition-colors py-1 hover:-translate-y-0.5 transition-transform"
            >
              {link.text}
            </Link>
          ))}
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-full text-white cursor-pointer shadow-sm hover:shadow hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Contact Us
          </Link>
        </ul>

        {/* Mobile Menu Toggle Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 text-gray-700 hover:text-blue-600 focus:outline-none cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-6 h-6"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="pointer-events-auto md:hidden fixed top-22 inset-x-4 max-w-sm mx-auto bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl p-6 border border-gray-100 flex flex-col space-y-3 z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              onClick={() => setIsOpen(false)}
              className="cursor-pointer hover:text-blue-600 transition-colors p-2 text-center font-jakarta font-semibold text-gray-800 hover:bg-blue-50 rounded-xl"
            >
              {link.text}
            </Link>
          ))}
          <Link
            to="contact"
            smooth={true}
            duration={500}
            onClick={() => setIsOpen(false)}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-full text-white cursor-pointer transition-colors text-center font-jakarta font-semibold shadow-sm"
          >
            Contact Us
          </Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;