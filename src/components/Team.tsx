// src/components/Team.tsx

import { useState } from "react";

// (Assuming same TeamMember type and teamData structure as before)
type TeamMember = { name: string; role: string; image: string; };
const teamData: { [key: string]: TeamMember[] } =  {
  "Convenors": [ { name: "Karthika", role: "CO-CONVENOR", image: "/executive/Karthika Raj .jpg", }, { name: "Adithyan A S", role: "CONVENOR", image: "/executive/Adithyan A S.jpg", }, { name: "Amina", role: "CO-CONVENOR", image: "/executive/Amina Jubair.jpg", }, ],
  "Student Advisors": [ { name: "Pranav", role: "Student Advisor", image: "/executive/Pranav.jpg", }],
  "Program Team": [ { name: "Abhinandana", role: "Event Coordinator", image: "/executive/Abhinandana.jpg", }, { name: "Ephrem", role: "Event Sub-Coordinator", image: "/executive/Ephrem Mathews.jpg", }, ],
  "Web Team": [ { name: "Naveed Niaz", role: "Web Team Co-Lead", image: "/executive/bbclogo2.png", }, { name: "Anjitha", role: "Web Team Co-Lead", image: "/executive/bbclogo2.png", }, ],
  "Design & Media": [ { name: "Greeshma", role: "Design Head", image: "/executive/Greeshma.jpg", }, { name: "Nani", role: "Media Head", image: "/executive/Nani B Anand.jpg", }, ],
  "Content Team": [ { name: "Suparna", role: "Content Head", image: "/executive/Suparna R.jpg", }, ],
  "Documentation Team": [ { name: "Shivahari", role: "J-SEC", image: "/executive/Shivahari Pradeepkumar.jpg", }, { name: "Akther", role: "G-SEC", image: "/executive/Mohamed Akther.jpg", },],
  "Marketing Team": [ { name: "Sheba", role: "PR Head", image: "/executive/Sheba Fathima S .jpg", }, ],
  "Department Reps": [],
};

const TeamCard = ({ name, role, image }: TeamMember) => (
  <div className="group flex flex-col items-center cursor-pointer">
    <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-blue-600 p-3 md:p-4 shadow-md group-hover:shadow-2xl group-hover:scale-105 group-hover:ring-4 group-hover:ring-blue-400/30 transition-all duration-300 overflow-hidden">
      <img
        src={image || '/executive/bbclogo2.png'}
        alt={name}
        className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-110"
      />
    </div>
    <p className="mt-4 font-semibold text-gray-800 text-center text-lg group-hover:text-blue-600 transition-colors duration-200">{name}</p>
    <div className="mt-1 border border-gray-400 px-3 py-0.5 rounded-full text-xs font-medium text-gray-600 group-hover:border-blue-500 group-hover:text-blue-600 transition-colors duration-200">{role}</div>
  </div>
);

export default function Team() {
  const [selectedTeam, setSelectedTeam] = useState("Convenors");
  const teamList = Object.keys(teamData);

  return (
    <div id="team" className="min-h-screen bg-gray-50 px-4 sm:px-20 py-12">
      <div className="text-center md:text-left md:ml-32">
        <h2 className="text-2xl font-bold mb-4 text-gray-300">OUR TEAM</h2>
        <h2 className="text-4xl md:text-6xl font-bold text-gray-500">Sailors Of BBC</h2>
      </div>

      <div className="flex flex-col-reverse lg:flex-row justify-center mt-12 md:mt-24 gap-12">
        {/* Team Member Grid (Left side on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-12 flex-1 justify-items-center">
          {teamData[selectedTeam].length > 0 ? (
            teamData[selectedTeam].map((member) => <TeamCard key={member.name} {...member} />)
          ) : (
            <p className="text-gray-500 col-span-full text-center text-lg">No members added yet.</p>
          )}
        </div>

        {/* Team Selection Buttons (Right side on desktop) */}
        <div className="flex flex-col gap-2 items-center lg:items-start">
          {teamList.map((item) => (
            <button key={item} onClick={() => setSelectedTeam(item)}
              className={`px-5 py-2 w-72 h-14 text-xl rounded-xl text-left font-medium border shadow-sm transition-all duration-200 hover:translate-x-1.5 ${selectedTeam === item ? "bg-blue-600 text-white shadow-md border-blue-600" : "bg-white text-gray-700 hover:bg-gray-100 border-gray-200"}`}>
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}