import React from 'react';
import DotPattern from '../components/DotPattern';
import img1 from '/images/kattan.png';
import img2 from '/images/unleash.png';
import img3 from '/images/choice.png';

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-screen bg-gradient-to-r from-custom-blue to-custom-indigo text-white overflow-hidden">
      
      {/* Background Dot Patterns */}
      <div className="absolute inset-0 z-0">
        <div className="hidden sm:block">
          <DotPattern size={350} color="rgba(255, 255, 255, 0.2)" style={{ position: 'absolute', top: '15%', left: '15%' }} />
          <DotPattern size={200} color="rgba(255, 255, 255, 0.2)" style={{ position: 'absolute', bottom: '-10%', left: '-5%' }} />
          <DotPattern size={200} color="rgba(255, 255, 255, 0.3)" style={{ position: 'absolute', bottom: '-10%', left: '20%' }} />
        </div>
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 h-full w-full p-8 sm:p-16 lg:p-24">

        {/* Text Content (positioned top-left) */}
        <div className="relative">
          <h1 className="sm:text-5xl sm:ml-80 sm:mt-32 mt-24 font-bold text-4xl">HEY THERE!</h1>
        <h2 className="sm:mt-4 sm:ml-80 sm:text-4xl text-3xl mt-2">Unleash yourself with BBC</h2>
        </div>

        {/* Image Cluster (positioned bottom-right) */}
        <div className="absolute bottom-0 right-0 h-[50%] w-[90%] sm:h-[70%] sm:w-[65%] md:w-[55%]">
          
          {/* Card 1 (Left) */}
          <img
            src={img1}
            alt="Abstract line art"
            className="absolute -bottom-[10%] sm:left-[0%] left-[10vw] w-[160px] h-[250px] sm:w-[290px] sm:h-[450px] 
                       border-8 bg-white rounded-2xl z-10"
          />

          {/* Card 2 (Center, Raised) */}
          <img
            src={img2}
            alt="Rocket in space illustration"
            className="absolute -bottom-[6%] sm:left-[20vw] left-[50vw] -translate-x-1/2 w-[160px] h-[250px] sm:w-[290px] sm:h-[450px] 
                       border-8 bg-white rounded-2xl z-20"
          />

          {/* Card 3 (Right) */}
          <img
            src={img3}
            alt="Cartoon boy with a backpack"
            className="absolute -bottom-[10%] right-[0%] sm:right-[15vw] w-[160px] h-[250px] sm:w-[290px] sm:h-[450px] 
                       border-8 bg-white rounded-2xl z-10"
          />
        </div>

      </div>
    </section>
  );
};

export default HeroSection;