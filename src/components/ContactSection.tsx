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

    emailjs
      .send(
        'service_fioiiar', // Replace with your EmailJS service ID
        'template_gthhcnq', // Replace with your EmailJS template ID
        formData,           // Form data to send
        'FTzvCpB38ZoHlHhUc'      // Replace with your EmailJS user ID
      )
      .then(() => {
        alert('Message sent successfully!');
      })
      .catch(() => {
        alert('Failed to send the message. Please try again later.');
      });
  };

  return (
    <section className="min-h-screen sm:p-10 px-4 pt-10 font-satoshi bg-gray-50">
    <h2 className="text-2xl font-bold mb-4 sm:ml-32 text-gray-300 text-center">CONTACT US</h2>
      <h2 className="sm:text-6xl text-4xl font-bold mb-4 sm:ml-32 text-gray-500 text-center">Have Any Queries?</h2>
      <div className="flex mt-10 sm:mx-32 flex-col md:flex-row">
        <div className="w-full md:w-2/5 bg-gradient-to-r from-custom-blue to-custom-indigo text-white p-6 sm:p-10">
          <h2 className="text-3xl sm:text-2xl font-semibold">Contact Information</h2>
          <p className='mt-5'>Ask your queries or share your ideas</p>
          <p className="mt-20">Phone: 9090909090</p>
          <p className="mt-5">Email: club@organization.com</p>
          <p className='mt-5'>College of Engineering Trivandrum<br></br>
          SreeKaryam P.O.</p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="w-full sm:w-3/5 bg-white p-10 sm:p-32 space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
          <input
            type="email"
            name="email"
            placeholder="Email ID"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
          <input
            type="phone"
            name="phone"
            placeholder="Mobile No."
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full border rounded p-2"
          ></textarea>
          <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
