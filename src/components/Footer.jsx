import React from "react";
import { FaGlobe, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import Logo1 from "../assets/cinema_factory_academy_logo.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
        {/* Logo & Intro */}
        <div className="flex flex-col md:flex-row md:items-center md:space-x-4">
          <img
            src={Logo1}
            alt="Cinematic Junior"
            className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-full border-2 border-gray-600"
          />
          <div className="mt-4 md:mt-0 flex flex-col">
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">Cinema Factory</h1>
            <p className="mt-2 text-sm sm:text-base text-gray-400 leading-relaxed">
              Guiding aspiring junior artists into the world of cinema.
              Our mission is to empower creativity, discipline, and passion for film.
              From acting basics to on-set experience, we prepare the next generation of storytellers.
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 md:mt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-yellow-400 mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#courses" className="hover:text-yellow-400 transition-colors">🎬 Courses</a></li>
            <li><a href="#mentors" className="hover:text-yellow-400 transition-colors">🌟 Mentors</a></li>
            <li><a href="#faq" className="hover:text-yellow-400 transition-colors">❓ FAQs</a></li>
            <li><a href="#contact" className="hover:text-yellow-400 transition-colors">📞 Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="mt-8 md:mt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-yellow-400 mb-4">Contact Us</h2>
          <p className="text-gray-400 mb-2 text-sm sm:text-base">
            📍 103/9, 5th Floor, David’s Tower 4th Avenue, 8th Ave, Kodambakkam, Chennai, Tamil Nadu 600024
          </p>
          <p className="text-gray-400 mb-2 text-sm sm:text-base">📞 +91 98765 43210</p>
          <p className="text-gray-400 mb-2 text-sm sm:text-base">✉️ contact@cinemafactoryacademy.com</p>

          <div className="flex space-x-3 mt-4">
            <a href="#" className="hover:text-yellow-400 flex items-center gap-0.5 transition-colors"><FaGlobe /> Website</a>
            <a href="#" className="hover:text-yellow-400 flex items-center gap-0.5 transition-colors"><FaFacebookF /> Facebook</a>
            <a href="#" className="hover:text-yellow-400 flex items-center gap-0.5 transition-colors"><FaInstagram /> Instagram</a>
            <a href="#" className="hover:text-yellow-400 flex items-center gap-0.5 transition-colors"><FaYoutube /> YouTube</a>
          </div>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm sm:text-base">
        © {new Date().getFullYear()} Big Bay Cinema Factory. All Rights Reserved.
      </div>
    </footer>
  );
}
