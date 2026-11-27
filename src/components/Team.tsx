// src/components/Team.tsx

import { useState, useRef, useEffect } from "react";

export type TeamMember = {
  name: string;
  role: string;
  title: string;
  image: string;
  department: string;
};

const allMembers: TeamMember[] = [
  {
    name: "Adithyan A S",
    role: "CONVENOR",
    title: "Convenor",
    image: "/executive/Adithyan A S.jpg",
    department: "Executive",
  },
  {
    name: "Karthika Raj",
    role: "CO-CONVENOR",
    title: "Co-Convenor",
    image: "/executive/Karthika Raj .jpg",
    department: "Executive",
  },
  {
    name: "Amina Jubair",
    role: "CO-CONVENOR",
    title: "Co-Convenor",
    image: "/executive/Amina Jubair.jpg",
    department: "Executive",
  },
  {
    name: "Pranav",
    role: "STUDENT ADVISOR",
    title: "Student Advisor",
    image: "/executive/Pranav.jpg",
    department: "Advisory",
  },
  {
    name: "Abhinandana",
    role: "EVENT COORDINATOR",
    title: "Event Coordinator",
    image: "/executive/Abhinandana.jpg",
    department: "Program Team",
  },
  {
    name: "Ephrem Mathews",
    role: "SUB-COORDINATOR",
    title: "Event Sub-Coordinator",
    image: "/executive/Ephrem Mathews.jpg",
    department: "Program Team",
  },
  {
    name: "Naveed Niaz",
    role: "WEB TEAM CO-LEAD",
    title: "Web Team Co-Lead",
    image: "/executive/bbclogo2.png",
    department: "Web Team",
  },
  {
    name: "Anjitha",
    role: "WEB TEAM CO-LEAD",
    title: "Web Team Co-Lead",
    image: "/executive/bbclogo2.png",
    department: "Web Team",
  },
  {
    name: "Greeshma",
    role: "DESIGN HEAD",
    title: "Design Head",
    image: "/executive/Greeshma.jpg",
    department: "Design & Media",
  },
  {
    name: "Nani B Anand",
    role: "MEDIA HEAD",
    title: "Media Head",
    image: "/executive/Nani B Anand.jpg",
    department: "Design & Media",
  },
  {
    name: "Suparna R",
    role: "CONTENT HEAD",
    title: "Content Head",
    image: "/executive/Suparna R.jpg",
    department: "Content Team",
  },
  {
    name: "Shivahari",
    role: "J-SEC",
    title: "J-SEC",
    image: "/executive/Shivahari Pradeepkumar.jpg",
    department: "Documentation",
  },
  {
    name: "Mohamed Akther",
    role: "G-SEC",
    title: "G-SEC",
    image: "/executive/Mohamed Akther.jpg",
    department: "Documentation",
  },
  {
    name: "Sheba Fathima S",
    role: "PR HEAD",
    title: "PR Head",
    image: "/executive/Sheba Fathima S .jpg",
    department: "Marketing Team",
  },
];

// Extract distinct titles in order
const distinctTitles = [
  "All",
  "Convenor",
  "Co-Convenor",
  "Student Advisor",
  "Event Coordinator",
  "Event Sub-Coordinator",
  "Web Team Co-Lead",
  "Design Head",
  "Media Head",
  "Content Head",
  "J-SEC",
  "G-SEC",
  "PR Head",
];

export default function Team() {
  const [selectedTitle, setSelectedTitle] = useState<string>("Convenor");
  const rowContainerRef = useRef<HTMLDivElement>(null);

  const isInitialMount = useRef(true);

  // Scroll only the horizontal row container when user actively changes title
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (selectedTitle === "All") return;
    const matchIndex = allMembers.findIndex((m) => m.title === selectedTitle);
    const container = rowContainerRef.current;
    if (matchIndex !== -1 && container) {
      const cards = container.children;
      const targetCard = cards[matchIndex] as HTMLElement;
      if (targetCard) {
        const scrollPosition =
          targetCard.offsetLeft - container.offsetWidth / 2 + targetCard.offsetWidth / 2;
        container.scrollTo({
          left: Math.max(0, scrollPosition),
          behavior: "smooth",
        });
      }
    }
  }, [selectedTitle]);

  const handleScroll = (direction: "left" | "right") => {
    if (rowContainerRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      rowContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="team" className="min-h-screen bg-gray-50 py-16 px-4 sm:px-8 lg:px-12 font-satoshi overflow-hidden">
      {/* Section Headings */}
      <div className="max-w-6xl mx-auto w-full text-center lg:text-left mb-8">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-jakarta text-xs font-bold uppercase tracking-widest mb-3">
          OUR TEAM
        </div>
        <h2 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-gray-800 tracking-tight">
          Sailors Of BBC
        </h2>
        <p className="font-jakarta text-gray-500 text-base sm:text-lg mt-3 max-w-xl">
          Meet the minds and leaders driving the Better By Choice community forward.
        </p>
      </div>

      <div className="max-w-6xl mx-auto w-full space-y-6">
        {/* Title Selection Bar */}
        <div className="relative">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {distinctTitles.map((title) => {
              const isTitleSelected = selectedTitle === title;
              return (
                <button
                  key={title}
                  onClick={() => setSelectedTitle(title)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-jakarta font-semibold transition-all duration-200 cursor-pointer ${
                    isTitleSelected
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-105"
                      : "bg-white text-gray-600 hover:text-blue-600 border border-gray-200/90 hover:border-blue-200"
                  }`}
                >
                  {title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row Header with Scroll Buttons */}
        <div className="flex items-center justify-between px-1 pt-2">
          <span className="text-xs font-jakarta font-bold uppercase tracking-wider text-gray-400">
            {selectedTitle === "All"
              ? "All Core Members"
              : `Showing: ${selectedTitle} (Holders enlarged)`}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleScroll("left")}
              aria-label="Scroll left"
              className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-300 shadow-xs transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => handleScroll("right")}
              aria-label="Scroll right"
              className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-300 shadow-xs transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Everyone Displayed as a Continuous Row */}
        <div className="relative py-4">
          <div
            ref={rowContainerRef}
            className="flex items-center gap-5 sm:gap-6 overflow-x-auto py-8 px-4 scroll-smooth scrollbar-none"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {allMembers.map((member) => {
              const isMatch = selectedTitle === "All" || member.title === selectedTitle;

              return (
                <div
                  key={member.name}
                  onClick={() => setSelectedTitle(member.title)}
                  style={{ scrollSnapAlign: "center" }}
                  className={`shrink-0 rounded-2xl flex flex-col items-center text-center cursor-pointer transition-all duration-300 select-none ${
                    isMatch
                      ? "w-56 sm:w-64 p-5 bg-white border-2 border-blue-600 shadow-2xl shadow-blue-500/20 scale-110 sm:scale-115 -translate-y-2 z-20 opacity-100 ring-4 ring-blue-500/10"
                      : "w-44 sm:w-48 p-4 bg-white/80 border border-gray-200/90 shadow-sm opacity-60 hover:opacity-95 hover:bg-white hover:scale-100 scale-95"
                  }`}
                >
                  {/* Member Photo (Enlarged when title matches) */}
                  <div
                    className={`relative rounded-full overflow-hidden transition-all duration-300 ${
                      isMatch
                        ? "w-24 h-24 sm:w-28 sm:h-28 ring-4 ring-blue-600 ring-offset-2 shadow-lg"
                        : "w-16 h-16 sm:w-20 sm:h-20 bg-gray-100"
                    }`}
                  >
                    <img
                      src={member.image || "/executive/bbclogo2.png"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Member Name */}
                  <h4
                    className={`mt-3 font-outfit font-bold tracking-tight line-clamp-1 transition-all ${
                      isMatch
                        ? "text-base sm:text-lg text-blue-600"
                        : "text-xs sm:text-sm text-gray-800"
                    }`}
                  >
                    {member.name}
                  </h4>

                  {/* Member Role / Title Below Photo & Name */}
                  <div
                    className={`mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-jakarta font-semibold tracking-wide border transition-colors ${
                      isMatch
                        ? "bg-blue-50 text-blue-700 border-blue-200 shadow-xs"
                        : "bg-gray-50 text-gray-500 border-gray-200"
                    }`}
                  >
                    {member.role}
                  </div>

                  {/* Active Title Badge */}
                  {isMatch && (
                    <span className="mt-2 text-[10px] font-jakarta font-bold uppercase tracking-wider text-blue-600">
                      ★ {member.title}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}