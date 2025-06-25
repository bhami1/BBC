import { useState } from "react";

type TeamMember = {
  name: string;
  role: string;
  image: string;
};

const teamData: { [key: string]: TeamMember[] } =  {
  "Convenors": [
    {
      name: "Mohamed Haneen",
      role: "CONVENOR",
      image: "/images/image1.png",
    },
    {
      name: "Adithyan A S",
      role: "CO-CONVENOR",
      image: "/images/image2.png",
    },
    {
      name: "Anjali Manikandan",
      role: "CO-CONVENOR",
      image: "/images/p1.jpg",
    },
  ],
  "Student Advisors": [],
  "Program Team": [],
  "Web Team": [],
  "Design & Media": [],
  "Content Team": [],
  "Documentation Team": [],
  "Marketing Team": [],
  "Department Reps": [],
};

type TeamCardProps = TeamMember;

const TeamCard = ({ name, role, image }: TeamCardProps) => (
  <div className="flex flex-col items-center">
    <div className="relative">
    <div className="w-80 h-80 rounded-full bg-blue-600">
      <img
        src={image}
        alt={name}
        className="w-80 h-80 p-6 object-cover rounded-full"
      />
    </div>
    </div>
    <p className="mt-4 font-semibold text-gray-800 text-center">{name}</p>
    <div className="mt-1 border border-gray-500 px-3 py-0.5 rounded text-xs font-medium">
      {role}
    </div>
  </div>
);

export default function SailorsOfBBC() {
  const [selectedTeam, setSelectedTeam] = useState("Convenors");
  const teamList = Object.keys(teamData);

  return (
    <div className="min-h-screen bg-gray-50 px-10 py-12">
      <h2 className="text-2xl font-bold mb-4 ml-32 text-gray-300 text-left">OUR TEAM</h2>
      <h2 className="text-6xl font-bold mb-4 ml-32 text-gray-500 text-left">Sailors Of BBC</h2>

      <div className="flex flex-col lg:flex-row justify-center mt-24 gap-20">
        <div className="flex flex-wrap justify-center gap-12">
          {teamData[selectedTeam].length > 0 ? (
            teamData[selectedTeam].map((member) => (
              <TeamCard key={member.name} {...member} />
            ))
          ) : (
            <p className="text-gray-500 text-center text-lg">No members added yet.</p>
          )}
        </div>

        <div className="flex flex-col gap-2 items-start">
          {teamList.map((item) => (
            <button
              key={item}
              onClick={() => setSelectedTeam(item)}
              className={`px-4 py-2 w-72 h-14 text-xl rounded-md text-left font-medium border transition-all duration-200 ${
                selectedTeam === item
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}