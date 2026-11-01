import React, { useState } from 'react';
import img1 from '/images/image1.png';
import img2 from '/images/image2.png';
import img3 from '/images/image3.png';

const tabData = {
  introduction: (
    <>
      <p className="text-xl md:text-2xl">
        We are a <span className='text-blue-600'>community</span> of dynamic and ambitious students who push boundaries, break stereotypes, and embrace challenges head-on with confident belief in our potential.
      </p>
      <p className="text-xl md:text-2xl mt-4">
        Our club is dedicated to nurturing the leadership, public speaking, and personal development skills of every member.
      </p>
    </>
  ),
  values: (
    <p className="text-xl md:text-2xl">
      We value <span className='text-blue-600'>inclusivity</span>, <span className='text-blue-600'>curiosity</span>, <span className='text-blue-600'>integrity</span>, and the courage to communicate ideas with clarity and empathy. Our community uplifts each other through constructive feedback, diverse viewpoints, and consistent support.
    </p>
  ),
  mission: (
    <p className="text-xl md:text-2xl">
      Our <span className='text-blue-600'>mission</span> is to create a platform for students to explore their full potential through leadership training, effective communication, and confidence-building experiences that prepare them to become impactful contributors to society.
    </p>
  ),
};

type TabName = 'introduction' | 'values' | 'mission';

const AboutUs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabName>('introduction');

  return (
    <section id="about" className="bg-gray-50 min-h-screen text-gray-800 p-4 lg:p-10">
      {/* Responsive Headings */}
      <div className="text-center lg:text-left lg:ml-32">
        <h2 className="text-2xl font-bold mb-4 text-gray-300">ABOUT US</h2>
        <h2 className="text-4xl lg:text-6xl pb-6 font-bold text-gray-500">Let’s get to know</h2>
      </div>

      {/* Responsive Tab Buttons */}
      <div className="text-lg lg:text-2xl mb-2 flex justify-center lg:justify-start lg:ml-32 text-gray-500">
        <button
          className={`mr-4 lg:mr-6 pb-1 transition-all duration-200 hover:-translate-y-0.5 hover:text-black ${activeTab === 'introduction' ? 'text-black border-b-2 border-blue-500 font-semibold' : ''}`}
          onClick={() => setActiveTab('introduction')}
        >
          Introduction
        </button>
        <button
          className={`mr-4 lg:mr-6 pb-1 transition-all duration-200 hover:-translate-y-0.5 hover:text-black ${activeTab === 'values' ? 'text-black border-b-2 border-blue-500 font-semibold' : ''}`}
          onClick={() => setActiveTab('values')}
        >
          Our Values
        </button>
        <button
          className={`pb-1 transition-all duration-200 hover:-translate-y-0.5 hover:text-black ${activeTab === 'mission' ? 'text-black border-b-2 border-blue-500 font-semibold' : ''}`}
          onClick={() => setActiveTab('mission')}
        >
          Our Mission
        </button>
      </div>

      {/* Responsive Content Area */}
      <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 pt-8">
        {/* Image Collage Card */}
        <div className="mx-auto sm:h-[460px] h-[300px] overflow-hidden sm:w-7/12 sm:ml-32 z-20 bg-gradient-to-r from-custom-blue to-custom-indigo border border-black rounded-2xl shadow-lg">
          <div className="mt-6 p-16 flex justify-center gap-0">
            <img
              src={img1}
              alt="Club discussions"
              className="sm:w-[300px] sm:h-[450px] w-[300px] h-[250px] border-8 -rotate-12 rounded-2xl shadow-xl transition-all duration-500 hover:rotate-0 hover:scale-105 hover:z-30 hover:shadow-2xl cursor-pointer"
            />
            <img
              src={img2}
              alt="Communication session"
              className="sm:w-[300px] sm:h-[450px] w-[300px] h-[250px] border-8 rounded-2xl z-10 -mt-5 sm:-mt-10 -ml-32 shadow-xl transition-all duration-500 hover:scale-105 hover:z-30 hover:shadow-2xl cursor-pointer"
            />
            <img
              src={img3}
              alt="Audience participation"
              className="sm:w-[300px] sm:h-[450px] w-[300px] h-[250px] border-8 rotate-12 rounded-2xl -ml-32 shadow-xl transition-all duration-500 hover:rotate-0 hover:scale-105 hover:z-30 hover:shadow-2xl cursor-pointer"
            /> 
          </div>
        </div>

        {/* Text Box Card */}
        <div className="w-full lg:w-1/4 lg:mr-32 lg:h-[460px] text-left border-black border bg-white rounded-2xl p-6 flex shadow-sm hover:shadow-md transition-shadow duration-300">
          <div key={activeTab} className="transition-opacity duration-300">{tabData[activeTab]}</div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;