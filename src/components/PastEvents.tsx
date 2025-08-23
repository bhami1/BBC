import React from 'react';
import img1 from '/images/p1.jpg';
import img2 from '/images/p2.jpg';
import img3 from '/images/p3.jpg';
import img4 from '/images/farewell.jpg';
import img5 from '/images/unleash.jpg';
import img6 from '/images/avalanche.jpg';

const PastEvents: React.FC = () => {
  const events = [
    { id: '1', title: 'Event Title 1', date: 'Date 1', imgSrc: img1 },
    { id: '2', title: 'Event Title 2', date: 'Date 2', imgSrc: img2 },
    { id: '3', title: 'Event Title 3', date: 'Date 3', imgSrc: img3 },
    { id: '4', title: 'Event Title 4', date: 'Date 4', imgSrc: img4 },
    { id: '5', title: 'Event Title 5', date: 'Date 5', imgSrc: img5 },
    { id: '6', title: 'Event Title 6', date: 'Date 6', imgSrc: img6 },
  ];

  return (
    <section className="min-h-screen bg-gray-50 p-4 lg:p-10">
      {/* Responsive Headings */}
      <div className="text-center lg:text-left lg:ml-32">
        <h2 className="text-2xl font-bold mb-4 text-gray-300">PAST EVENTS</h2>
        <h2 className="text-4xl lg:text-6xl font-bold mb-4 text-gray-500">Refreshing Memories</h2>
      </div>

      {/* Responsive Main Content Area */}
      <div className="mx-auto lg:mx-32 mt-10 flex gap-8">
        {/* Decorative Bar - Hidden on mobile, visible on desktop */}
        <div className="hidden lg:block bg-gradient-to-r from-custom-blue to-custom-indigo w-10"></div>
        
        {/* Responsive Grid for Event Cards */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {events.map((event) => (
            <div key={event.id} className="bg-white p-4 border border-gray-200 rounded-lg shadow-md flex flex-col">
              <img
                src={event.imgSrc}
                alt={event.title}
                className="w-full h-48 object-cover rounded"
              />
              <div className="mt-4 flex-grow">
                <p className="font-semibold text-lg">{event.title}</p>
                <p className="text-gray-600 text-sm">{event.date}</p>
              </div>
              <button className="mt-4 w-full px-2 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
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