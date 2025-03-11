import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section className="p-10 h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-4 ml-32 text-gray-300 text-left">CONTACT US</h2>
      <h2 className="text-6xl font-bold mb-4 ml-32 text-gray-500 text-left">Have Any Queries?</h2>
      <div className="mx-32 mt-10 flex md:flex-row">
        <div className="w-2/5 p-10 bg-gradient-to-r from-custom-blue to-custom-indigo text-white">
          <h2 className="text-3xl font-semibold">Contact Information</h2>
          <p className='mt-5'>Ask your queries or share your ideas</p>
          <p className="mt-20">Phone: 9090909090</p>
          <p className="mt-5">Email: club@organization.com</p>
          <p className='mt-5'>College of Engineering Trivandrum<br></br>
          SreeKaryam P.O.</p>
        </div>
        <form className="space-y-4 w-3/5 p-32 bg-white">
        <h1 className='text-3xl  text-gray-500'>We Would love to hear from you</h1>
          <input type="text" placeholder="Your Name" className="w-full p-2 border rounded" />
          <input type="email" placeholder="Email ID" className="w-full p-2 border rounded" />
          <input type="phone" placeholder="Mobile No." className="w-full p-2 border rounded" />
          <textarea placeholder="Your Message" className="w-full p-2 border rounded"></textarea>
          <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">Submit</button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
