import React, { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section className="min-h-screen sm:p-10 px-4 pt-10 font-satoshi bg-gray-50">
    <h2 className="text-2xl font-bold mb-4 sm:ml-32 text-gray-300 text-center sm:text-left">CONTACT US</h2>
      <h2 className="sm:text-6xl text-4xl font-bold mb-4 sm:ml-32 text-gray-500 text-center sm:text-left">Have Any Queries?</h2>
      <div className="flex mt-10 sm:mx-32 flex-col md:flex-row rounded-2xl overflow-hidden shadow-lg border border-gray-200">
        <div className="w-full md:w-2/5 bg-gradient-to-r from-custom-blue to-custom-indigo text-white p-6 sm:p-10">
          <h2 className="text-3xl sm:text-2xl font-semibold">Contact Information</h2>
          <p className='mt-5 text-blue-100'>Ask your queries or share your ideas</p>
          <p className="mt-20">Phone: +917012826173</p>
          <p className="mt-5">Email: cetbbcclub@cet.ac.in</p>
          <p className='mt-5'>College of Engineering Trivandrum<br></br>
          SreeKaryam P.O.</p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="w-full sm:w-3/5 bg-white p-8 sm:p-16 lg:p-24 space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Email ID"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
          />
          <input
            type="phone"
            name="phone"
            placeholder="Mobile No."
            value={formData.phone}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
          />
          <textarea
            name="message"
            rows={4}
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-300 resize-none"
          ></textarea>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-3 rounded-lg w-full shadow-md hover:shadow-lg active:scale-[0.99] transition-all duration-200">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
