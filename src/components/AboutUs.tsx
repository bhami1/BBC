// src/components/AboutUs.tsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {Link} from 'react-router-dom';

interface AboutUsData {
  imgSrc: string;
}

const AboutUs: React.FC = () => {
  const [aboutData, setAboutData] = useState<AboutUsData[]>([]);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/about');
        setAboutData(response.data);
      } catch (err) {
        console.error('Error fetching About Us data:', err);
      }
    };

    fetchAboutData();
  }, []);

  return (
    <section id="about" className="bg-custom-white h-screen text-gray-800 p-10">
      <h2 className="text-2xl font-bold mb-4 ml-32 text-gray-300 text-left">ABOUT US</h2>
      <h2 className="text-6xl pb-6 font-bold mb-4 ml-32 text-gray-500 text-left">Let’s get to know</h2>
      <p className="text-2xl mb-8 text-left ml-32 text-gray-500"><Link
      className='hover:text-black active:text-black !important'>Introduction</Link> | 
      <Link to="#1" className='hover:text-black active:text-black'>Our Values</Link> | <Link
      className='hover:text-black'>Our Mission</Link></p>
      <div className='flex gap-16 pt-8'>
      {aboutData.length > 0 ? (
          aboutData.map((item, index) => (
            <div key={index} className="mx-auto w-3/5 ml-32 bg-gradient-to-r from-custom-blue to-custom-indigo border border-black rounded-2xl">
              <img src={item.imgSrc} alt={`About Us ${index + 1}`} className="w-full h-auto rounded" />
            </div>
          ))
        ) : (
          <p className="text-2xl p-4">No data available</p>
        )}
      <div className='w-1/4 text-left mr-32 border-black border bg-white rounded-2xl'>
      <p className='text-2xl p-4'>"We are a community of dynamic and ambitious students
        who push boundaries, break stereotypes, and embrace
        challenges head-on with confident belief in our potential.
      </p>
      <p className='text-2xl p-4'>
        Our club is dedicated to naturing the leadership, public
        speaking, and personal development skills of every member.
      </p>
      </div>
      </div>
    </section>
  );
};

export default AboutUs;
