import { useState } from "react";
import DotPattern from "./DotPattern";

const events: { [key: number]: { title: string; date: string; image: string } } = {
  25: {
    title: "Unleash 4.0",
    date: "25th Nov",
    image: "/images/unleash.png",
  },
};

const now = new Date();

const months = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
];

const month = months[now.getMonth()]

function getDaysInMonth(monthIndex : number, year : number) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export default function CalendarSection() {
  const [selectedDate, setSelectedDate] = useState(now.getDate()); // default to 25th
  const event = events[selectedDate];
  const currentMonthIndex = now.getMonth();
  const currentYear = now.getFullYear();
  const daysInMonth = getDaysInMonth(currentMonthIndex, currentYear);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col px-6 py-12 space-y-8">
      {/* Header */}
      <h2 className="text-2xl font-bold mb-4 ml-32 text-gray-300 text-left">UPCOMING EVENTS</h2>
      <h2 className="text-6xl font-bold mb-4 ml-32 text-gray-500 text-left">Mark Your Calendars</h2>

      <div className="flex flex-col md:flex-row gap-20 h-full w-5/6 pt-10 mx-auto">
        {/* Event Card */}
        <div className="rounded-xl border-dashed border border-black overflow-hidden shadow-sm w-full md:w-1/3 bg-white">
          <img
            src={event?.image}
            alt="event"
            className="w-full h-[400px] p-5 rounded-3xl object-cover"
          />
          <div className="p-4 text-center">
            <h2 className="font-semibold text-lg text-gray-800">
              {event?.title || "No event"}
            </h2>
            <p className="text-sm text-gray-500">{event?.date || "—"}</p>
            <a href="link">
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700">
              Explore more 
            </button>
            </a>
          </div>
        </div>

        {/* Calendar */}
        <div className="rounded-2xl px-20 overflow-hidden bg-gradient-to-br from-[#2A4AFF] to-[#0D1DAD] text-white w-full md:w-2/3">
        <DotPattern size={300} color="rgba(255, 255, 255, 0.2)" style={{ marginTop:'-25%', marginLeft: '-30%', paddingBottom:'20' }} />
        <DotPattern size={200} color="rgba(255, 255, 255, 0.2)" style={{ marginTop:'-30%', marginLeft: '25%', paddingBottom:'30' }} />
        <DotPattern size={200} color="rgba(255, 255, 255, 0.3)" style={{ marginTop:'-20%', marginLeft: '95%', paddingBottom:'10' }} />
          <div className="bg-white overflow-hidden rounded-xl pb-5 -mb-10 text-black w-full">
            <div className="p-6 text-center text-blue-600 text-4xl font-semibold">
              {month} <span className="font-normal text-xl text-gray-500">2024</span>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 px-4 text-center text-xs text-gray-500 mb-2 font-medium">
              <div>MON</div>
              <div>TUE</div>
              <div>WED</div>
              <div>THU</div>
              <div>FRI</div>
              <div>SAT</div>
              <div>SUN</div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-7 gap-2 px-4 pb-4">
              {Array.from({ length: daysInMonth }, (_, i) => {
                const date = i + 1;
                const isSelected = date === selectedDate;
                return (
                  <div
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`text-center py-2 rounded-lg cursor-pointer ${
                      isSelected
                        ? "bg-blue-600 text-white font-semibold"
                        : "bg-white hover:bg-gray-100"
                    }`}
                  >
                    {date}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
