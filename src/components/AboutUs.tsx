import React, { useState } from 'react';
import img1 from '/images/image1.png'
import img2 from '/images/image2.png'
import img3 from '/images/image3.png'

const AboutUs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'introduction' | 'values' | 'mission'>('introduction');

  const renderContent = () => {
    switch (activeTab) {
      case 'introduction':
        return (
          <div className="flex gap-16 pt-8">
            <div className="mx-auto h-[460px] overflow-hidden w-7/12 ml-32 z-20 bg-gradient-to-r from-custom-blue to-custom-indigo border border-black rounded-2xl">
            <div className="mt-6 p-16 flex justify-center gap-4">
            <img
              src={img1}
              alt={`Hero Image`}
              className="w-[300px] h-[450px] border-8 border-white -rotate-12 rounded-2xl"
            />
            <img
                src={img2}
                alt={`Hero Image`}
                className="w-[300px] h-[450px] border-8 border-white rounded-2xl z-10 -mt-10 -ml-32"
            />
            <img
                src={img3}
                alt={`Hero Image`}
                className="w-[300px] h-[450px] border-8 border-white rotate-12 rounded-2xl -ml-32"
            /> 
            </div>
            </div>
            <div className="w-1/4 text-left h-[460px] mr-32 border-black border bg-white rounded-2xl">
              <p className="text-2xl p-4">
                We are a <span className='text-blue-600'>community</span> of dynamic and ambitious students
                who push boundaries, break stereotypes, and embrace
                challenges head-on with confident belief in our potential.
              </p>
              <p className="text-2xl p-4">
                Our club is dedicated to nurturing the leadership, public
                speaking, and personal development skills of every member.
              </p>
            </div>
          </div>
        );
      case 'values':
        return (
         <div className="flex gap-16 pt-8">
            <div className="mx-auto h-[460px] overflow-hidden w-7/12 ml-32 z-20 bg-gradient-to-r from-custom-blue to-custom-indigo border border-black rounded-2xl">
            <div className="mt-6 p-16 flex justify-center gap-4">
            <img
              src={img1}
              alt={`Hero Image`}
              className="w-[300px] h-[450px] border-8 -rotate-12 rounded-2xl"
            />
            <img
                src={img2}
                alt={`Hero Image`}
                className="w-[300px] h-[450px] border-8 rounded-2xl z-10 -mt-10 -ml-32"
            />
            <img
                src={img3}
                alt={`Hero Image`}
                className="w-[300px] h-[450px] border-8 rotate-12 rounded-2xl -ml-32"
            /> 
            </div>
            </div>
            <div className="w-1/4 text-left h-[460px] mr-32 border-black border bg-white rounded-2xl">
              <p className="text-2xl p-4">
              We value <span className='text-blue-600'>inclusivity</span>, <span className='text-blue-600'>curiosity</span>, <span className='text-blue-600'>integrity</span>, and the courage to communicate ideas
              with clarity and empathy. Our community uplifts each other through constructive feedback,
              diverse viewpoints, and consistent support.
              </p>
            </div>
          </div>
        );
      case 'mission':
        return (
          <div className="flex gap-16 pt-8">
            <div className="mx-auto h-[460px] overflow-hidden w-7/12 ml-32 z-20 bg-gradient-to-r from-custom-blue to-custom-indigo border border-black rounded-2xl">
            <div className="mt-6 p-16 flex justify-center gap-4">
            <img
              src={img1}
              alt={`Hero Image`}
              className="w-[300px] h-[450px] border-8 -rotate-12 rounded-2xl"
            />
            <img
                src={img2}
                alt={`Hero Image`}
                className="w-[300px] h-[450px] border-8 rounded-2xl z-10 -mt-10 -ml-32"
            />
            <img
                src={img3}
                alt={`Hero Image`}
                className="w-[300px] h-[450px] border-8 rotate-12 rounded-2xl -ml-32"
            /> 
            </div>
            </div>
            <div className="w-1/4 text-left h-[460px] mr-32 border-black border rounded-2xl">
              <p className="text-2xl p-4">
              Our <span className='text-blue-600'>mission</span> is to create a platform for students to explore their full potential
              through leadership training, effective communication, and confidence-building experiences
              that prepare them to become impactful contributors to society.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="about" className="bg-custom-white min-h-screen text-gray-800 p-10">
      <h2 className="text-2xl font-bold mb-4 ml-32 text-gray-300 text-left">ABOUT US</h2>
      <h2 className="text-6xl pb-6 font-bold mb-4 ml-32 text-gray-500 text-left">Let’s get to know</h2>

      {/* Tab Buttons */}
      <div className="text-2xl mb-8 ml-32 text-gray-500">
        <button
          className={`mr-6 hover:text-black ${activeTab === 'introduction' ? 'text-black border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('introduction')}
        >
          Introduction
        </button>
        <button
          className={`mr-6 hover:text-black ${activeTab === 'values' ? 'text-black border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('values')}
        >
          Our Values
        </button>
        <button
          className={`hover:text-black ${activeTab === 'mission' ? 'text-black border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('mission')}
        >
          Our Mission
        </button>
      </div>

      {/* Dynamic Content */}
      {renderContent()}
    </section>
  );
};

export default AboutUs;
