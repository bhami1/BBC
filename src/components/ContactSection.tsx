import React, { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="min-h-screen py-16 px-4 sm:px-8 lg:px-12 font-satoshi bg-gray-50">
      {/* Section Headings */}
      <div className="max-w-6xl mx-auto w-full text-center lg:text-left mb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-jakarta text-xs font-bold uppercase tracking-widest mb-3">
          CONTACT US
        </div>
        <h2 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-gray-800 tracking-tight">
          Have Any Queries?
        </h2>
        <p className="font-jakarta text-gray-500 text-base sm:text-lg mt-3 max-w-xl">
          Get in touch with us for collaborations, memberships, or any club inquiries.
        </p>
      </div>

      <div className="max-w-6xl mx-auto w-full bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-200/90 flex flex-col md:flex-row">
        {/* Contact Info Card */}
        <div className="w-full md:w-5/12 bg-gradient-to-br from-custom-blue to-custom-indigo text-white p-8 sm:p-12 flex flex-col justify-between">
          <div>
            <span className="text-xs font-jakarta font-bold uppercase tracking-widest text-blue-200">
              Reach Out
            </span>
            <h3 className="font-outfit text-2xl sm:text-3xl font-extrabold mt-1">
              Contact Information
            </h3>
            <p className="font-jakarta mt-3 text-blue-100/90 text-sm sm:text-base leading-relaxed">
              Have questions about our sessions or want to join BBC? Drop a message and we will get back to you!
            </p>

            <div className="mt-8 space-y-5 font-jakarta text-sm">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white/10 shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs text-blue-200 block uppercase font-bold tracking-wider">Phone</span>
                  <a href="tel:+917012826173" className="hover:text-blue-200 transition-colors">
                    +91 7012826173
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white/10 shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs text-blue-200 block uppercase font-bold tracking-wider">Email</span>
                  <a href="mailto:cetbbcclub@cet.ac.in" className="hover:text-blue-200 transition-colors">
                    cetbbcclub@cet.ac.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white/10 shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs text-blue-200 block uppercase font-bold tracking-wider">Location</span>
                  <p className="leading-snug">
                    College of Engineering Trivandrum<br />
                    Sreekaryam, Thiruvananthapuram, Kerala
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/15 text-xs text-blue-200 font-jakarta">
            BBC Club • Be the voice, not an echo.
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="w-full md:w-7/12 p-8 sm:p-12 space-y-4 bg-white flex flex-col justify-center"
        >
          {submitted && (
            <div className="p-3.5 rounded-xl bg-green-50 border border-green-200 text-green-800 text-xs sm:text-sm font-jakarta flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Thank you! Your message has been received. We'll be in touch soon.
            </div>
          )}

          <div>
            <label className="block text-xs font-jakarta font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Your Name *
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. Rahul Sharma"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm font-jakarta focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all hover:border-gray-300"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-jakarta font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="you@cet.ac.in"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm font-jakarta focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all hover:border-gray-300"
              />
            </div>

            <div>
              <label className="block text-xs font-jakarta font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm font-jakarta focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all hover:border-gray-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-jakarta font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Your Message *
            </label>
            <textarea
              name="message"
              required
              rows={4}
              placeholder="How can we help or what would you like to discuss?"
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm font-jakarta focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all hover:border-gray-300 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-jakarta text-sm font-bold rounded-xl shadow-md hover:shadow-lg active:scale-[0.99] transition-all duration-200 cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
