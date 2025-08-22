// Contact.jsx
import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="bg-gray-100 text-gray-900 py-12 px-6 md:px-12 lg:px-20">
      <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent mb-8 text-center">
        Contact Us
      </h2>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
        {/* Left: Google Map */}
        <div className="md:w-1/2 h-104 rounded-lg overflow-hidden border-1 border-gray-400 shadow-lg">
          <iframe
            title="Cinema Factory Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.6235630661915!2d80.2253282750083!3d13.046853790834857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266d5b6e8e36f%3A0x872c0d1f60c0e8c8!2sDavid's%20Tower%2C%204th%20Ave%2C%20Kodambakkam%2C%20Chennai%2C%20Tamil%20Nadu%20600024!5e0!3m2!1sen!2sin!4v1692622852000!5m2!1sen!2sin"
            className="w-full h-full"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        {/* Right: Contact Form */}
        <div className="md:w-1/2  p-  flex flex-col gap-4 ">
          <input
            type="text"
            placeholder="Your Name"
            className="px-4 py-3 rounded-md text-gray-900 border border-gray-400 outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="px-4 py-3 rounded-md text-gray-900 border border-gray-400 outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="text"
            placeholder="Subject"
            className="px-4 py-3 rounded-md text-gray-900 border border-gray-400 outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <textarea
            rows={5}
            placeholder="Message"
            className="px-4 py-3 rounded-md text-gray-900 border border-gray-400 outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <button className="bg-yellow-400 text-gray-900 font-semibold py-3 rounded-md hover:bg-yellow-500 transition-all">
            Send Message
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
