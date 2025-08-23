import React from 'react';
import DotPattern from '../components/DotPattern';
import img1 from '/images/kattan.png'
import img2 from '/images/unleash.png'
import img3 from '/images/choice.png'

const HeroSection: React.FC = () => {

  return (
    <section className="h-screen bg-gradient-to-r from-custom-blue to-custom-indigo overflow-hidden text-white py-20">
      <div className="sm:flex -z-10 hidden">
      <DotPattern size={350} color="rgba(255, 255, 255, 0.2)" style={{ position: 'absolute', top: '15%', left: '15%', zIndex: '1' }} />
      <DotPattern size={200} color="rgba(255, 255, 255, 0.2)" style={{ position: 'absolute', bottom: '-10%', left: '-5%', zIndex: '1' }} />
      <DotPattern size={200} color="rgba(255, 255, 255, 0.3)" style={{ position: 'absolute', bottom: '-10%', left: '20%', zIndex: '1' }} />
      </div>
      <div className="sm:ml-96 sm:my-36 sm:text-left">
        <h1 className="sm:text-5xl sm:ml-10 font-bold mt-14 ml-10 text-4xl">HEY THERE!</h1>
        <h2 className="sm:mt-4 sm:ml-10 sm:text-4xl text-3xl ml-10 mt-2">Unleash yourself with BBC</h2>
        <div className="sm:mt-24 mt-20 p-16 flex sm:ml-28 ml-24 justify-center sm:gap-4 gap-2">
          <img
              src={img1}
              alt={`Hero Image`}
              className="sm:w-[290px] sm:h-[450px] h-[250px] border-8 bg-white sm:mt-0 mt-14 rounded-2xl z-10"
          />
          <img
              src={img2}
              alt={`Hero Image`}
              className="sm:w-[290px] sm:h-[450px] h-[250px] border-8 bg-white rounded-2xl z-20 mt-8 sm:-mt-10 -ml-20"
          />
          <img
              src={img3}
              alt={`Hero Image`}
              className="sm:w-[290px] sm:h-[450px] h-[250px] border-8 bg-white rounded-2xl sm:mt-0 mt-14 z-10 -ml-20"
          /> 
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
