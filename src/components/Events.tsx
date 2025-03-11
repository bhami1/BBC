import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Event {
  title: string;
  date: string;
  imgSrc: string;
}

const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/events');
        setEvents(response.data);
      } catch (err) {
        console.error('Error fetching events:', err);
      }
    };

    fetchEvents();
  }, []);

  return (
    <section className="p-10 h-screen bg-custom-white">
      <h2 className="text-2xl font-bold mb-4 ml-32 text-gray-300 text-left">UPCOMING EVENTS</h2>
      <h2 className="text-6xl font-bold mb-4 ml-32 text-gray-500 text-left">Mark Your Calendars</h2>
      <div className="flex pt-10">
        {events.length > 0 && (
          <div className="mx-auto p-6 w-1/4 text-center ml-32 border-black border rounded-2xl bg-blue-100">
            <img
              src={events[0].imgSrc}
              alt={events[0].title}
              className="w-full object-cover rounded-md"
            />
            <p className="mt-2 font-semibold">{events[0].title}</p>
            <p className="text-gray-600">{events[0].date}</p>
            <button className="mx-auto mt-4 px-4 py-2 bg-blue-600 text-white rounded-3xl">
              Explore more
            </button>
          </div>
        )}
        <div className="calendar mx-auto flex w-1/2 justify-center mr-32">
          <div className="bg-gradient-to-r from-custom-blue to-custom-indigo p-4 w-full rounded-md text-center">
            <p className="font-semibold">November 2024</p>
            <div className="grid grid-cols-7 gap-1 mt-4">
              {Array.from({ length: 30 }, (_, i) => (
                <div key={i} className="p-2 bg-white rounded">{i + 1}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
