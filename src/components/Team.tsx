import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface TeamMember {
  name: string;
  role: string;
  imgSrc: string;
}

const Team: React.FC = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/team');
        setTeamMembers(response.data);
      } catch (err) {
        console.error('Error fetching team data:', err);
      }
    };

    fetchTeamData();
  }, []);

  return (
    <section className="px-10 pt-10 mb-44 h-screen bg-custom-white">
      <h2 className="text-2xl font-bold mb-4 ml-32 text-gray-300 text-left">OUR TEAM</h2>
      <h2 className="text-6xl font-bold mb-4 ml-32 text-gray-500 text-left">Sailors Of BBC</h2>
      <div className="flex mt-10">
        <div className="grid grid-cols lg:grid-cols-3 mx-32 gap-10">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="mx-auto text-center items-center justify-center p-8 bg-blue-100 rounded-full shadow"
            >
              <img
                src={member.imgSrc}
                alt={member.name}
                className="w-64 h-64 bg-blue-700 mx-auto rounded-full object-cover"
              />
              <p className="mt-4 font-semibold">{member.name}</p>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
