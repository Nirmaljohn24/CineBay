import React, { useState, useEffect } from "react";
import Logo from "../assets/Cinema_factory.logo.png"; // adjust path if needed

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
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
        {/* Desktop Only */}
        <div className="hidden md:flex items-center gap-3">
          <input
            type="text"
            placeholder="Search..."
            className="input input-bordered w-40 md:w-56 bg-gray-800 text-white border-gray-700 placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-400"
          />
          <button className="btn bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white font-bold border-none px-6 rounded-full shadow-md hover:scale-105 transition duration-300 ease-in-out">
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
              <button className="btn bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white font-bold border-none w-full rounded-full shadow-md hover:scale-105 transition duration-300 ease-in-out">
                Apply Now
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
