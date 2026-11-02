// src/components/Events.tsx

import { useState, useEffect } from "react";
import DotPattern from "./DotPattern";
import unleashImg from "/images/unleash.png";
import { subscribeToEvents, ClubEvent } from "../firebase/eventsService";

const defaultUpcomingEvents: ClubEvent[] = [
  {
    title: "Unleash 4.0",
    date: "25th Nov",
    dateTimestamp: new Date(2026, 10, 25).getTime(),
    month: 10,
    day: 25,
    year: 2026,
    image: unleashImg,
    category: "Flagship Summit",
    description: "The annual communication, personal development, and confidence summit of CET BBC Club.",
  },
];

const months = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
];

function getDaysInMonth(monthIndex: number, year: number) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function getFirstDayOfMonth(monthIndex: number, year: number) {
  const day = new Date(year, monthIndex, 1).getDay();
  // Monday-first offset: Mon=0, Tue=1, ..., Sun=6
  return (day + 6) % 7;
}

export default function Events() {
  const now = new Date();
  const [currentDate, setCurrentDate] = useState<Date>(new Date(now.getFullYear(), 10, 1));
  const [selectedDay, setSelectedDay] = useState<number>(25);
  const [eventsList, setEventsList] = useState<ClubEvent[]>(defaultUpcomingEvents);

  useEffect(() => {
    const unsubscribe = subscribeToEvents((items) => {
      if (items && items.length > 0) {
        setEventsList(items);
      } else {
        setEventsList(defaultUpcomingEvents);
      }
    });
    return () => unsubscribe();
  }, []);

  const currentMonthIndex = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const daysInMonth = getDaysInMonth(currentMonthIndex, currentYear);
  const firstDayOffset = getFirstDayOfMonth(currentMonthIndex, currentYear);

  const currentEvent = eventsList.find(
    (e) => e.month === currentMonthIndex && e.day === selectedDay
  );

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonthIndex - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonthIndex + 1, 1));
  };

  return (
    <section id="events" className="min-h-screen bg-gray-50 flex flex-col px-4 sm:px-8 lg:px-12 py-16 space-y-10">
      {/* Section Headings */}
      <div className="text-center lg:text-left lg:ml-24 max-w-3xl">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-jakarta text-xs font-bold uppercase tracking-widest mb-3">
          UPCOMING EVENTS
        </div>
        <h2 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-gray-800 tracking-tight">
          Mark Your Calendars
        </h2>
        <p className="font-jakarta text-gray-500 text-base sm:text-lg mt-3">
          Stay in tune with our regular workshops, discussions, and flagship summits.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 w-full max-w-6xl mx-auto items-stretch">
        {/* Event Showcase Card */}
        <div className="w-full lg:w-5/12 bg-white rounded-3xl border border-gray-200/80 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between">
          {currentEvent ? (
            <div className="flex flex-col h-full">
              <div className="relative h-60 sm:h-72 overflow-hidden bg-gradient-to-br from-custom-blue to-custom-indigo">
                <img
                  src={currentEvent.image}
                  alt={currentEvent.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-blue-700 text-xs font-jakarta font-bold uppercase tracking-wider shadow">
                  {currentEvent.category || "Event"}
                </div>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-blue-600 text-xs sm:text-sm font-jakarta font-semibold mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    {currentEvent.date}
                  </div>
                  <h3 className="font-outfit text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                    {currentEvent.title}
                  </h3>
                  <p className="font-jakarta text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">
                    {currentEvent.description}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-jakarta text-gray-400 font-medium">CET BBC Club</span>
                  <a href="#about" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-jakarta text-xs sm:text-sm font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-200">
                    Explore More
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 sm:p-12 h-full min-h-[380px] flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-outfit text-xl sm:text-2xl font-bold text-gray-800">
                No Event on {months[currentMonthIndex]} {selectedDay}
              </h3>
              <p className="font-jakarta text-sm text-gray-500 mt-2 max-w-xs leading-relaxed">
                There are no scheduled sessions for this date. Check out our upcoming flagship gathering!
              </p>
              <button
                onClick={() => {
                  setCurrentDate(new Date(currentYear, 10, 1));
                  setSelectedDay(25);
                }}
                className="mt-6 px-5 py-2.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 font-jakarta text-xs sm:text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
              >
                View Next Event: Unleash 4.0 (Nov 25)
              </button>
            </div>
          )}
        </div>

        {/* Interactive Calendar Widget */}
        <div className="relative rounded-3xl p-6 sm:p-8 lg:p-10 overflow-hidden bg-gradient-to-br from-[#2A4AFF] to-[#0D1DAD] text-white w-full lg:w-7/12 shadow-xl flex flex-col justify-between">
          {/* Decorative Dot Patterns */}
          <div className="hidden sm:block pointer-events-none">
            <DotPattern size={300} color="rgba(255, 255, 255, 0.15)" style={{ position: 'absolute', top: '-10%', left: '-15%' }} />
            <DotPattern size={200} color="rgba(255, 255, 255, 0.15)" style={{ position: 'absolute', bottom: '-15%', right: '-5%' }} />
          </div>

          <div className="relative z-10 bg-white rounded-2xl shadow-xl overflow-hidden text-gray-900">
            {/* Calendar Header with Month Navigation */}
            <div className="p-4 sm:p-6 flex items-center justify-between border-b border-gray-100">
              <button
                onClick={handlePrevMonth}
                aria-label="Previous month"
                className="p-2 rounded-full hover:bg-gray-100 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="font-outfit text-xl sm:text-2xl font-bold tracking-tight">
                <span className="text-blue-600">{months[currentMonthIndex]}</span>{" "}
                <span className="text-gray-400 font-normal">{currentYear}</span>
              </div>

              <button
                onClick={handleNextMonth}
                aria-label="Next month"
                className="p-2 rounded-full hover:bg-gray-100 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Weekday Labels */}
            <div className="grid grid-cols-7 px-3 sm:px-6 pt-4 text-center text-xs font-jakarta font-semibold text-gray-400 tracking-wider">
              <div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div><div>SUN</div>
            </div>

            {/* Calendar Days Grid */}
            <div className="grid grid-cols-7 gap-1 sm:gap-2 p-3 sm:p-6">
              {/* Empty padding cells for correct weekday start */}
              {Array.from({ length: firstDayOffset }).map((_, i) => (
                <div key={`offset-${i}`} className="py-2.5"></div>
              ))}

              {/* Real month days */}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1;
                const isSelected = day === selectedDay;
                const hasEvent = eventsList.some(
                  (e) => e.month === currentMonthIndex && e.day === day
                );

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`relative py-2 sm:py-3 rounded-xl font-jakarta text-sm sm:text-base transition-all duration-200 flex flex-col items-center justify-center select-none ${
                      isSelected
                        ? "bg-blue-600 text-white font-bold shadow-md scale-105"
                        : "hover:bg-blue-50 text-gray-700 hover:text-blue-600 hover:scale-105 active:scale-95"
                    }`}
                  >
                    <span>{day}</span>
                    {hasEvent && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                          isSelected ? "bg-white" : "bg-blue-600"
                        }`}
                      ></span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

