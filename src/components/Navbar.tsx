// src/components/Navbar.tsx
import React from 'react';
import { Link } from 'react-scroll';
import reactlogo from '../assets/bbclogo2.png';

const Navbar: React.FC = () => {
  return (
    <div className='flex justify-center'>
    <nav className="h-16 bg-white absolute top-4 z-50 shadow-lg flex justify-between px-6 rounded-full">
        <div className="flex items-center space-x-2 cursor-pointer">
            <img src={reactlogo} alt='logo' className='h-12 pl-0 pr-6'/>
        </div>

        <ul className="flex space-x-6 text-black font-medium items-center">
          <Link
            to="about"
            smooth={true}
            duration={500}
            className="cursor-pointer hover:text-blue-600 transition-colors"
          >
            About us
          </Link>
          <Link
            to="events"
            smooth={true}
            duration={500}
            className="cursor-pointer hover:text-blue-600 transition-colors"
          >
            Events
          </Link>
          <Link
            to="team"
            smooth={true}
            duration={500}
            className="cursor-pointer hover:text-blue-600 transition-colors"
          >
            Our Team
          </Link>
          <Link
            to="achievements"
            smooth={true}
            duration={500}
            className="cursor-pointer hover:text-blue-600 transition-colors"
          >
            Achievements
          </Link>
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="px-4 py-2 bg-blue-500 rounded-full text-white cursor-pointer hover:bg-blue-600 transition-colors"
          >
            Contact Us
          </Link>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-white cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </div>
    </nav>
    </div>
  );
};

export default Navbar;

