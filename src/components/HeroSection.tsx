import React, { useEffect, useState } from 'react';
import DotPattern from '../components/DotPattern';
import axios from 'axios';

interface HeroImage {
  imgSrc: string;
}

const HeroSection: React.FC = () => {
  const [heroImages, setHeroImages] = useState<HeroImage[]>([]);

  useEffect(() => {
    const fetchHeroImages = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/hero');
        setHeroImages(response.data);
      } catch (err) {
        console.error('Error fetching Hero images:', err);
      }
    };

    fetchHeroImages();
  }, []);

  return (
    <section className="h-screen bg-gradient-to-r from-custom-blue to-custom-indigo text-white py-20">
      <DotPattern size={350} color="rgba(255, 255, 255, 0.2)" style={{ position: 'absolute', top: '15%', left: '15%' }} />
      <DotPattern size={200} color="rgba(255, 255, 255, 0.2)" style={{ position: 'absolute', bottom: '15%', right: '15%' }} />
      <DotPattern size={200} color="rgba(255, 255, 255, 0.3)" style={{ position: 'absolute', bottom: '-10%', left: '20%' }} />
      <div className="ml-96 my-36 text-left">
        <h1 className="text-5xl ml-10 font-bold">HEY PEEPS!</h1>
        <h2 className="mt-4 ml-10 text-4xl">Unleash yourself with BBC</h2>
        <div className="mt-6 p-16 flex ml-10 justify-center gap-4">
          {heroImages.map((image, index) => (
            <img
              key={index}
              src={image.imgSrc}
              alt={`Hero Image ${index + 1}`}
              className="w-52 h-72 border-8 rounded-2xl "
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
