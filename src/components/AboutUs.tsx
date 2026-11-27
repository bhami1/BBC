import React, { useState } from 'react';
import img1 from '/images/image1.png';
import img2 from '/images/image2.png';
import img3 from '/images/image3.png';

const tabData = {
  introduction: (
    <div className="space-y-4">
      <p className="font-jakarta text-base sm:text-lg text-gray-700 leading-relaxed">
        We are a <span className="text-blue-600 font-bold">community</span> of dynamic and ambitious students who push boundaries, break stereotypes, and embrace challenges head-on with confident belief in our potential.
      </p>
      <p className="font-jakarta text-sm sm:text-base text-gray-600 leading-relaxed">
        Our club is dedicated to nurturing the leadership, public speaking, and personal development skills of every member across all engineering disciplines.
      </p>
    </div>
  ),
  values: (
    <div className="space-y-3">
      <p className="font-jakarta text-base sm:text-lg text-gray-700 leading-relaxed">
        We stand on the pillars of <span className="text-blue-600 font-bold">Inclusivity</span>, <span className="text-blue-600 font-bold">Curiosity</span>, and <span className="text-blue-600 font-bold">Integrity</span>.
      </p>
      <ul className="space-y-2 text-sm sm:text-base text-gray-600 font-jakarta list-disc list-inside">
        <li>Courage to express ideas with clarity and empathy.</li>
        <li>Constructive feedback that drives continuous personal growth.</li>
        <li>Mutual respect across diverse student viewpoints.</li>
      </ul>
    </div>
  ),
  mission: (
    <div className="space-y-4">
      <p className="font-jakarta text-base sm:text-lg text-gray-700 leading-relaxed">
        Our <span className="text-blue-600 font-bold">mission</span> is to build an empowering platform for students to unlock their full potential.
      </p>
      <p className="font-jakarta text-sm sm:text-base text-gray-600 leading-relaxed">
        Through hands-on leadership training, debate, and collaborative workshops, we prepare future professionals to be confident communicators and impactful contributors to society.
      </p>
    </div>
  ),
};

type TabName = 'introduction' | 'values' | 'mission';

const AboutUs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabName>('introduction');

  return (
    <section id="about" className="bg-gray-50 min-h-screen py-16 px-4 sm:px-8 lg:px-12 font-satoshi">
      {/* Section Headings */}
      <div className="max-w-6xl mx-auto w-full text-center lg:text-left mb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-jakarta text-xs font-bold uppercase tracking-widest mb-3">
          ABOUT US
        </div>
        <h2 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-gray-800 tracking-tight">
          Let’s Get to Know
        </h2>
        <p className="font-jakarta text-gray-500 text-base sm:text-lg mt-3 max-w-xl">
          Learn what makes CET BBC Club a home for leaders and passionate communicators.
        </p>
      </div>

      <div className="max-w-6xl mx-auto w-full">
        {/* Tab Buttons */}
        <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 mb-8 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveTab('introduction')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-jakarta font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === 'introduction'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-white text-gray-600 hover:text-blue-600 border border-gray-200 hover:border-blue-200'
            }`}
          >
            Introduction
          </button>
          <button
            onClick={() => setActiveTab('values')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-jakarta font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === 'values'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-white text-gray-600 hover:text-blue-600 border border-gray-200 hover:border-blue-200'
            }`}
          >
            Our Values
          </button>
          <button
            onClick={() => setActiveTab('mission')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-jakarta font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === 'mission'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-white text-gray-600 hover:text-blue-600 border border-gray-200 hover:border-blue-200'
            }`}
          >
            Our Mission
          </button>
        </div>

        {/* Content Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Image Fan Collage Card */}
          <div className="lg:col-span-7 h-[340px] sm:h-[420px] rounded-3xl bg-gradient-to-br from-custom-blue to-custom-indigo p-6 sm:p-8 flex items-center justify-center relative overflow-hidden shadow-xl border border-blue-400/20">
            <div className="flex items-center justify-center relative w-full h-full">
              <img
                src={img1}
                alt="Club discussions"
                className="w-36 h-48 sm:w-48 sm:h-64 object-cover -rotate-12 rounded-2xl border-4 border-white shadow-2xl -mr-8 sm:-mr-12 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 cursor-pointer"
              />
              <img
                src={img2}
                alt="Communication session"
                className="w-40 h-52 sm:w-52 sm:h-72 object-cover rounded-2xl border-4 border-white shadow-2xl z-10 hover:scale-105 transition-all duration-300 cursor-pointer"
              />
              <img
                src={img3}
                alt="Audience participation"
                className="w-36 h-48 sm:w-48 sm:h-64 object-cover rotate-12 rounded-2xl border-4 border-white shadow-2xl -ml-8 sm:-ml-12 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 cursor-pointer"
              />
            </div>
          </div>

          {/* Text Description Box */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-200/90 p-6 sm:p-8 shadow-md flex flex-col justify-between min-h-[340px]">
            <div>
              <span className="text-[11px] font-jakarta font-bold uppercase tracking-wider text-blue-600 mb-2 block">
                {activeTab.toUpperCase()}
              </span>
              <div key={activeTab} className="animate-in fade-in duration-300">
                {tabData[activeTab]}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-jakarta text-gray-400">Be The Voice, Not An Echo</span>
              <span className="text-xs font-jakarta text-blue-600 font-semibold">BBC CET</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;