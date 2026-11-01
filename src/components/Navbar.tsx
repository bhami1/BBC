// src/components/Navbar.tsx

import React, { useState } from 'react';
import { Link } from 'react-scroll';
import reactlogo from '../assets/bbclogo2.png';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Define nav links in an array for easier mapping
  const navLinks = [
    { to: "about", text: "About us" },
    { to: "events", text: "Events" },
    { to: "team", text: "Our Team" },
    { to: "achievements", text: "Achievements" },
  ];

  return (
    <div className='w-full flex justify-center'>
      <nav className="h-16 bg-white/90 backdrop-blur-md absolute top-4 z-50 shadow-lg border border-gray-100 flex justify-between items-center px-4 md:px-6 rounded-full w-11/12 md:w-auto transition-all duration-300">
        {/* Logo */}
        <Link to="hero" smooth={true} duration={500} className="flex items-center pr-6 cursor-pointer">
          <img src={reactlogo} alt='logo' className='h-12 hover:scale-105 transition-transform duration-300'/>
        </Link>

        {/* Desktop Menu Links */}
        <ul className="hidden md:flex space-x-6 text-black font-medium items-center">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              className="cursor-pointer hover:text-blue-600 transition-all duration-200 hover:-translate-y-0.5"
            >
              {link.text}
            </Link>
          ))}
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="px-4 py-2 bg-blue-500 rounded-full text-white cursor-pointer hover:bg-blue-600 hover:shadow-md hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Contact Us
          </Link>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 focus:outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-6 h-6"
            >
              {isOpen ? (
                // Close Icon (X)
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                // Hamburger Icon
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu (Dropdown) */}
      {isOpen && (
        <ul className="md:hidden absolute top-10 pt-16 mx-auto w-11/12 bg-white shadow-xl rounded-2xl p-4 flex flex-col space-y-3 z-40">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              onClick={() => setIsOpen(false)} // Close menu on click
              className="cursor-pointer hover:text-blue-600 transition-colors p-2 text-center font-medium"
            >
              {link.text}
            </Link>
          ))}
          <Link
            to="contact"
            smooth={true}
            duration={500}
            onClick={() => setIsOpen(false)} // Close menu on click
            className="px-4 py-2 bg-blue-500 rounded-full text-white cursor-pointer hover:bg-blue-600 transition-colors text-center font-medium"
          >
            Contact Us
          </Link>
        </ul>
      )}
    </div>
  );
};

export default Navbar;