import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../assets/Cinema_factory.logo.png"; // adjust path

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={`navbar fixed top-0 left-0 w-full z-50 px-6 transition-all duration-500 ${
          scrolled
            ? "bg-black/20 backdrop-blur-md shadow-lg"
            : "bg-gradient-to-r from-gray-900 via-gray-800 to-black shadow-md"
        } text-white`}
      >
        {/* Left Section - Logo */}
        <div className="navbar-start">
          <a href="/" className="flex items-center gap-2">
            <img
              src={Logo}
              alt="Cinema Factory Logo"
              className="h-12 w-auto object-contain hover:scale-105 transition-transform duration-300 filter brightness-0 invert"
            />
          </a>
        </div>

        {/* Center Section - Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-lg font-medium">
            <li><a className="hover:text-yellow-400 transition">Home</a></li>
            <li>
              <details>
                <summary className="hover:text-yellow-400 transition">Movies</summary>
                <ul className="p-2 bg-gray-900 text-white shadow rounded-box">
                  <li><a className="hover:text-yellow-400">Action</a></li>
                  <li><a className="hover:text-yellow-400">Drama</a></li>
                  <li><a className="hover:text-yellow-400">Comedy</a></li>
                  <li><a className="hover:text-yellow-400">Romantic</a></li>
                </ul>
              </details>
            </li>
            <li><a className="hover:text-yellow-400 transition">Artists</a></li>
            <li><a className="hover:text-yellow-400 transition">Gallery</a></li>
            <li><a className="hover:text-yellow-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="navbar-end flex items-center gap-3">
          <div className="hidden md:flex items-center gap-3">
            <input
              type="text"
              placeholder="Search..."
              className="input input-bordered w-40 md:w-56 bg-gray-800 text-white border-gray-700 placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-400"
            />
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white font-bold border-none px-6 rounded-full shadow-md hover:scale-105 transition duration-300 ease-in-out"
            >
              Apply Now
            </button>
          </div>

          {/* Mobile Dropdown */}
          <div className="dropdown dropdown-end lg:hidden">
            <label tabIndex={0} className="btn btn-ghost btn-circle">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-gray-900 text-white rounded-box w-52"
            >
              <li><a className="hover:text-yellow-400">Home</a></li>
              <li>
                <details>
                  <summary className="hover:text-yellow-400">Movies</summary>
                  <ul className="p-2 bg-gray-800 rounded-box">
                    <li><a className="hover:text-yellow-400">Action</a></li>
                    <li><a className="hover:text-yellow-400">Drama</a></li>
                    <li><a className="hover:text-yellow-400">Comedy</a></li>
                    <li><a className="hover:text-yellow-400">Romantic</a></li>
                  </ul>
                </details>
              </li>
              <li><a className="hover:text-yellow-400">Artists</a></li>
              <li><a className="hover:text-yellow-400">Gallery</a></li>
              <li><a className="hover:text-yellow-400">Contact</a></li>

              {/* Mobile Search */}
              <li className="mt-2">
                <input
                  type="text"
                  placeholder="Search..."
                  className="input input-bordered w-full bg-gray-800 text-white border-gray-700 placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-400"
                />
              </li>

              {/* Mobile Apply Now */}
              <li className="mt-2">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white font-bold border-none w-full rounded-full shadow-md hover:scale-105 transition duration-300 ease-in-out"
                >
                  Apply Now
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)} // click outside closes modal
          >
            <motion.div
              className="bg-white rounded-xl shadow-xl w-full max-w-lg md:max-w-2xl lg:max-w-2xl p-6 md:p-8 relative max-h-[90vh] overflow-auto"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 text-xl font-bold"
              >
                ✕
              </button>

              {/* Form Title */}
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 text-center">
                Junior Artist Application
              </h2>
              <p className="text-gray-600 mb-6 text-center">
                Fill out your details and we will get back to you soon!
              </p>

              {/* Form */}
              <form className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="px-4 py-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="px-4 py-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <input
                  type="text"
                  placeholder="Phone Number"
                  className="px-4 py-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <input
                  type="text"
                  placeholder="Preferred Role"
                  className="px-4 py-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <textarea
                  rows={4}
                  placeholder="Additional Information"
                  className="px-4 py-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button
                  type="submit"
                  className="bg-yellow-400 text-gray-900 font-semibold py-3 rounded-md hover:bg-yellow-500 transition-all"
                >
                  Submit Application
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
