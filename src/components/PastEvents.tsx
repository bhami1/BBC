import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Event {
  id: string;
  title: string;
  date: string;
  imgSrc: string;
}

const PastEvents: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        console.log("Fetching past events...");

        // Fetch data from your backend
        const response = await axios.get('http://localhost:5000/api/past-events');
        
        console.log("Response received:", response);  // Log the whole response
        setEvents(response.data);  // Set the events if data is present

        // Check if the data is valid
        if (response.data && response.data.length > 0) {
          console.log("Events data:", response.data);  // Log the events data
        } else {
          console.log("No events found.");
        }
      } catch (err: any) {
        console.error("Error details:", err.response?.status, err.response?.data);  // Log error response
      }
    };

    fetchImages();
  }, []);

  console.log("Current events state:", events);  // Log the events state after setting

  return (
    <section className="h-screen bg-custom-white p-10">
      <h2 className="text-2xl font-bold mb-4 ml-32 text-gray-300 text-left">PAST EVENTS</h2>
      <h2 className="text-6xl font-bold mb-4 ml-32 text-gray-500 text-left">Refreshing Memories</h2>
      <div className="mx-32 m-10 flex">
        <div className="bg-gradient-to-r from-custom-blue to-custom-indigo w-10"></div>
        <div className="mx-10 grid md:grid-cols-4 gap-4">
          {events.map((event) => (
            <div key={event.id} className="bg-white p-4 border border-black rounded-md shadow-md">
              <img
                src={event.imgSrc}
                alt={event.title}
                className="w-64 h-48 object-cover rounded"
              />
              <p className="mt-2 font-semibold">{event.title}</p>
              <p className="text-gray-600">{event.date}</p>
              <button className="mt-4 w-full px-2 py-1 bg-blue-600 text-white rounded">
                Memories
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PastEvents;
