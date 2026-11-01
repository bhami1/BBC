import React from 'react';
import { Link } from 'react-scroll';
import DotPattern from '../components/DotPattern';
import boldImg from '/images/bold.webp';
import unleashImg from '/images/unleash.png';
import confidentImg from '/images/confident.webp';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-r from-custom-blue to-custom-indigo text-white overflow-hidden flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:py-0">
      
      {/* Background Dot Patterns */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="hidden sm:block">
          <DotPattern size={350} color="rgba(255, 255, 255, 0.15)" style={{ position: 'absolute', top: '12%', left: '8%' }} />
          <DotPattern size={250} color="rgba(255, 255, 255, 0.12)" style={{ position: 'absolute', bottom: '-5%', right: '8%' }} />
          <DotPattern size={200} color="rgba(255, 255, 255, 0.2)" style={{ position: 'absolute', top: '25%', right: '35%' }} />
        </div>
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">

        {/* Text Content */}
        <div className="text-center lg:text-left max-w-xl">
          {/* Badge: BE BOLD AND CONFIDENT */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-jakarta font-bold tracking-widest uppercase mb-5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-300 animate-pulse"></span>
            BE BOLD AND CONFIDENT
          </div>

          <h1 className="font-outfit text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none text-white drop-shadow-sm">
            HEY THERE!
          </h1>
          <h2 className="font-outfit mt-4 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-blue-200">
            Unleash yourself with BBC
          </h2>
          <p className="font-jakarta mt-5 text-base sm:text-xl text-blue-100/95 leading-relaxed font-normal max-w-lg mx-auto lg:mx-0">
            Step into a community where your voice matters, your ideas shine, and your leadership begins.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <Link
              to="about"
              smooth={true}
              duration={500}
              className="font-jakarta px-6 py-3 bg-white text-blue-700 font-bold rounded-full shadow-lg hover:bg-blue-50 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Get to Know Us
            </Link>
            <Link
              to="past-events"
              smooth={true}
              duration={500}
              className="font-jakarta px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/30 backdrop-blur-sm hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              View Gallery
            </Link>
          </div>
        </div>

        {/* 3-Card Fan Showcase (All 3 images fully visible) */}
        <div className="relative flex items-end justify-center pt-8 pb-4 shrink-0">
          
          {/* Card 1: BOLD */}
          <div className="relative group w-[125px] h-[195px] sm:w-[185px] sm:h-[280px] lg:w-[215px] lg:h-[330px] -rotate-6 -mr-6 sm:-mr-10 mb-2 sm:mb-4 bg-white border-4 sm:border-8 border-white rounded-2xl shadow-xl overflow-hidden z-10 transition-all duration-500 hover:rotate-0 hover:scale-105 hover:z-30 hover:shadow-2xl cursor-pointer">
            <img
              src={boldImg}
              alt="Be Bold"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 sm:px-3 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow">
              Bold
            </div>
          </div>

          {/* Card 2: UNLEASH (Center, Raised) */}
          <div className="relative group w-[140px] h-[220px] sm:w-[205px] sm:h-[315px] lg:w-[240px] lg:h-[370px] mb-8 sm:mb-12 bg-white border-4 sm:border-8 border-white rounded-2xl shadow-2xl overflow-hidden z-20 animate-float-slow transition-all duration-500 hover:scale-105 hover:z-30 cursor-pointer">
            <img
              src={unleashImg}
              alt="Unleash with BBC"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 sm:px-3 py-0.5 rounded-full bg-blue-600/90 backdrop-blur-sm text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow">
              Unleash
            </div>
          </div>

          {/* Card 3: CONFIDENT */}
          <div className="relative group w-[125px] h-[195px] sm:w-[185px] sm:h-[280px] lg:w-[215px] lg:h-[330px] rotate-6 -ml-6 sm:-ml-10 mb-2 sm:mb-4 bg-white border-4 sm:border-8 border-white rounded-2xl shadow-xl overflow-hidden z-10 transition-all duration-500 hover:rotate-0 hover:scale-105 hover:z-30 hover:shadow-2xl cursor-pointer">
            <img
              src={confidentImg}
              alt="Be Confident"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 sm:px-3 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow">
              Confident
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HeroSection;