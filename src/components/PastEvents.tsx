import React from 'react';
import img1 from '/images/p1.jpg'
import img2 from '/images/p2.jpg'
import img3 from '/images/p3.jpg'
import img4 from '/images/farewell.jpg'
import img5 from '/images/unleash.jpg'
import img6 from '/images/avalanche.jpg'

const PastEvents: React.FC = () => {
  const events=[{
    id: 'ok',
    title: 'event',
    date: 'date',
    imgSrc: img1,
  }, {
    id: 'ok',
    title: 'event',
    date: 'date',
    imgSrc: img2,
  }, {
    id: 'ok',
    title: 'event',
    date: 'date',
    imgSrc: img3,
  },{
    id: 'ok',
    title: 'event',
    date: 'date',
    imgSrc: img4,
  },{
    id: 'ok',
    title: 'event',
    date: 'date',
    imgSrc: img5,
  },{
    id: 'ok',
    title: 'event',
    date: 'date',
    imgSrc: img6,
  }]

  return (
    <section className="h-screen bg-custom-white mb-24 p-10">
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
