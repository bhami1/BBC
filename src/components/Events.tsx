// src/components/Events.tsx

import { useState, useEffect } from "react";
import unleashImg from "/images/unleash.png";
import { subscribeToEvents, ClubEvent } from "../supabase/eventsService";
import { subscribeToPosters, EventPoster, defaultPosters } from "../supabase/postersService";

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
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const weekdays = ["M", "T", "W", "T", "F", "S", "S"];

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
  const [postersList, setPostersList] = useState<EventPoster[]>(defaultPosters);
  const [activePosterIndex, setActivePosterIndex] = useState<number>(0);
  const [previewPoster, setPreviewPoster] = useState<EventPoster | null>(null);

  useEffect(() => {
    const unsubscribeEvents = subscribeToEvents((items) => {
      if (items && items.length > 0) {
        setEventsList(items);
      } else {
        setEventsList(defaultUpcomingEvents);
      }
    });

    const unsubscribePosters = subscribeToPosters((posters) => {
      if (posters && posters.length > 0) {
        setPostersList(posters);
      } else {
        setPostersList(defaultPosters);
      }
    });

    return () => {
      unsubscribeEvents();
      unsubscribePosters();
    };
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

  const handleNextPoster = () => {
    setActivePosterIndex((prev) => (prev + 1) % postersList.length);
  };

  const handlePrevPoster = () => {
    setActivePosterIndex((prev) => (prev - 1 + postersList.length) % postersList.length);
  };

  const currentPoster = postersList[activePosterIndex] || postersList[0];

  return (
    <section id="events" className="min-h-screen bg-gray-50 flex flex-col px-4 sm:px-8 lg:px-12 py-16">
      {/* Section Headings */}
      <div className="max-w-6xl mx-auto w-full text-center lg:text-left mb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-jakarta text-xs font-bold uppercase tracking-widest mb-3">
          UPCOMING EVENTS & POSTERS
        </div>
        <h2 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-gray-800 tracking-tight">
          Mark Your Calendars
        </h2>
        <p className="font-jakarta text-gray-500 text-base sm:text-lg mt-3 max-w-xl">
          Stay in tune with our regular workshops, discussions, and upcoming event posters.
        </p>
      </div>

      {/* Main Content Grid: Event / Poster Showcase & Compact Calendar */}
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Event Showcase OR Upcoming Event Posters */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
          {currentEvent ? (
            /* Selected Calendar Day has an Event */
            <div className="flex flex-col">
              <div className="relative h-56 sm:h-64 overflow-hidden bg-gradient-to-br from-custom-blue to-custom-indigo">
                <img
                  src={currentEvent.image}
                  alt={currentEvent.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-blue-700 text-xs font-jakarta font-bold uppercase tracking-wider shadow">
                  {currentEvent.category || "Event"}
                </div>
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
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
                  <p className="font-jakarta text-sm sm:text-base text-gray-600 mt-2.5 leading-relaxed">
                    {currentEvent.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-jakarta text-gray-400 font-medium">CET BBC Club</span>
                  <a
                    href="#contact"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-jakarta text-xs sm:text-sm font-semibold rounded-full shadow-sm hover:shadow transition-all duration-200"
                  >
                    Join Session
                  </a>
                </div>
              </div>
            </div>
          ) : (
            /* Area Utilized for Displaying Upcoming Event Posters */
            <div className="flex flex-col">
              {currentPoster && (
                <>
                  {/* Poster Showcase Container */}
                  <div
                    onClick={() => setPreviewPoster(currentPoster)}
                    className="relative h-64 sm:h-72 overflow-hidden bg-gray-900 cursor-pointer group"
                  >
                    <img
                      src={currentPoster.imageUrl}
                      alt={currentPoster.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                    {/* Top Badges */}
                    <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-blue-600/90 text-white text-xs font-jakarta font-bold uppercase tracking-wider shadow backdrop-blur-sm">
                        Upcoming Event Poster
                      </span>
                      {postersList.length > 1 && (
                        <span className="px-2.5 py-1 rounded-full bg-black/60 text-white/90 text-[11px] font-jakarta font-medium backdrop-blur-sm">
                          {activePosterIndex + 1} / {postersList.length}
                        </span>
                      )}
                    </div>

                    {/* Hover expand hint */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="px-3 py-1.5 rounded-full bg-white/90 text-gray-900 text-xs font-bold shadow-md flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="15 3 21 3 21 9"></polyline>
                          <polyline points="9 21 3 21 3 15"></polyline>
                          <line x1="21" y1="3" x2="14" y2="10"></line>
                          <line x1="3" y1="21" x2="10" y2="14"></line>
                        </svg>
                        Full Poster
                      </span>
                    </div>
                  </div>

                  {/* Poster Details & Controls */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      {currentPoster.dateText && (
                        <div className="inline-flex items-center gap-1.5 text-blue-600 text-xs sm:text-sm font-jakarta font-semibold mb-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                          </svg>
                          {currentPoster.dateText}
                        </div>
                      )}
                      <h3 className="font-outfit text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                        {currentPoster.title}
                      </h3>
                      <p className="font-jakarta text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                        {currentPoster.description || "Upcoming flagship session by CET BBC Club. Mark the date and prepare to unleash your voice!"}
                      </p>
                    </div>

                    {/* Poster Navigation Controls */}
                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {postersList.length > 1 && (
                          <>
                            <button
                              onClick={handlePrevPoster}
                              aria-label="Previous poster"
                              className="p-2 rounded-full border border-gray-200 hover:border-blue-300 text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                              </svg>
                            </button>
                            <button
                              onClick={handleNextPoster}
                              aria-label="Next poster"
                              className="p-2 rounded-full border border-gray-200 hover:border-blue-300 text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                              </svg>
                            </button>
                          </>
                        )}
                        <span className="text-[11px] font-jakarta text-gray-400 ml-1">
                          Click image to expand
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          setCurrentDate(new Date(currentYear, 10, 1));
                          setSelectedDay(25);
                        }}
                        className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-jakarta text-xs font-semibold rounded-full transition-colors cursor-pointer"
                      >
                        Check Nov 25 Event &rarr;
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right: Compact, Clean Calendar Widget */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-200/90 shadow-md p-5 sm:p-6 flex flex-col">
          {/* Calendar Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <h3 className="font-outfit text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
                {months[currentMonthIndex]} <span className="text-gray-400 font-normal">{currentYear}</span>
              </h3>
              <span className="text-[11px] font-jakarta text-gray-400">Click a date to explore</span>
            </div>

            <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100">
              <button
                onClick={handlePrevMonth}
                aria-label="Previous month"
                className="p-1.5 rounded-lg hover:bg-white hover:shadow-xs text-gray-600 hover:text-blue-600 transition-all cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={handleNextMonth}
                aria-label="Next month"
                className="p-1.5 rounded-lg hover:bg-white hover:shadow-xs text-gray-600 hover:text-blue-600 transition-all cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Weekday Row */}
          <div className="grid grid-cols-7 pt-4 pb-2 text-center text-xs font-jakarta font-bold text-gray-400">
            {weekdays.map((w, idx) => (
              <div key={idx} className="py-1">
                {w}
              </div>
            ))}
          </div>

          {/* Calendar Days Grid */}
          <div className="grid grid-cols-7 gap-y-1.5 gap-x-1 sm:gap-x-1.5 pt-1">
            {/* Empty offset padding cells */}
            {Array.from({ length: firstDayOffset }).map((_, i) => (
              <div key={`offset-${i}`} className="h-8 sm:h-9"></div>
            ))}

            {/* Days of month */}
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
                  className={`relative h-8 sm:h-9 w-8 sm:w-9 mx-auto rounded-xl font-jakarta text-xs sm:text-sm font-medium transition-all duration-150 flex flex-col items-center justify-center select-none cursor-pointer ${
                    isSelected
                      ? "bg-blue-600 text-white font-bold shadow-md scale-105"
                      : hasEvent
                      ? "bg-blue-50 text-blue-700 font-bold hover:bg-blue-100"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <span>{day}</span>
                  {hasEvent && (
                    <span
                      className={`w-1 h-1 rounded-full absolute bottom-1 ${
                        isSelected ? "bg-white" : "bg-blue-600"
                      }`}
                    ></span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Event Quick Legend */}
          <div className="mt-5 pt-3.5 border-t border-gray-100 flex items-center justify-between text-[11px] font-jakarta text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Scheduled Event
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-100 border border-blue-600"></span>
              Selected Date
            </span>
          </div>
        </div>
      </div>

      {/* Fullscreen Poster Preview Modal */}
      {previewPoster && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewPoster(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            onClick={() => setPreviewPoster(null)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[90vh] flex flex-col items-center"
          >
            <img
              src={previewPoster.imageUrl}
              alt={previewPoster.title}
              className="max-h-[80vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="text-white font-outfit text-xl sm:text-2xl font-bold">
                {previewPoster.title}
              </h3>
              {previewPoster.dateText && (
                <p className="text-blue-300 font-jakarta text-xs sm:text-sm mt-1">
                  {previewPoster.dateText}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
