import React from 'react';
import DotPattern from '../components/DotPattern';
import img1 from '/images/kattan.png'
import img2 from '/images/unleash.png'
import img3 from '/images/choice.png'

const HeroSection: React.FC = () => {

  return (
    <section className="h-screen bg-gradient-to-r from-custom-blue to-custom-indigo overflow-hidden text-white py-20">
      <DotPattern size={350} color="rgba(255, 255, 255, 0.2)" style={{ position: 'absolute', top: '15%', left: '15%' }} />
      <DotPattern size={200} color="rgba(255, 255, 255, 0.2)" style={{ position: 'absolute', bottom: '-10%', left: '-5%' }} />
      <DotPattern size={200} color="rgba(255, 255, 255, 0.3)" style={{ position: 'absolute', bottom: '-10%', left: '20%' }} />
      <div className="ml-96 my-36 text-left">
        <h1 className="text-5xl ml-10 font-bold">HEY THERE!</h1>
        <h2 className="mt-4 ml-10 text-4xl">Unleash yourself with BBC</h2>
        <div className="mt-24 p-16 flex ml-28 justify-center gap-4">
          <img
              src={img1}
              alt={`Hero Image`}
              className="w-[290px] h-[450px] border-8 bg-white rounded-2xl"
          />
          <img
              src={img2}
              alt={`Hero Image`}
              className="w-[290px] h-[450px] border-8 bg-white rounded-2xl z-10 -mt-10 -ml-20"
          />
          <img
              src={img3}
              alt={`Hero Image`}
              className="w-[290px] h-[450px] border-8 bg-white rounded-2xl -ml-20"
          /> 
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
