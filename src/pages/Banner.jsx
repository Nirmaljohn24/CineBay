import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { IoIosArrowUp } from "react-icons/io";
import BannerImg from "../assets/Banner_Img.jpg"; // adjust path if needed

const Banner = () => {
  const [showScroll, setShowScroll] = useState(false);

  // Show scroll button only when user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="relative w-full h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${BannerImg})` }}
    >
      {/* Overlay for dark effect */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Text overlay with animation */}
      <motion.div
        className="relative flex flex-col items-center justify-center h-full text-center px-4"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.h1
          className="text-4xl md:text-7xl font-extrabold text-[#FFD700] drop-shadow-lg tracking-wide"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          Film
        </motion.h1>
        <motion.p
          className="mt-4 text-2xl md:text-3xl font-semibold text-white/90 italic drop-shadow-md"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        >
          All about filmmaking!
        </motion.p>
      </motion.div>

      {/* Floating Buttons - Fixed Bottom Right */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
        {/* Scroll to Top (only visible when scrolling) */}
        {showScroll && (
          <button
            onClick={scrollToTop}
            className="p-4 rounded-full shadow-lg transition transform hover:scale-110 bg-transparent"
          >
            <IoIosArrowUp size={26} className="text-cyan-500" />
          </button>
        )}

        {/* WhatsApp with pulse effect */}
        <motion.a
          href="https://wa.me/9884683888" // Replace with your WhatsApp number
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-full shadow-lg bg-transparent"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaWhatsapp size={28} className="text-green-500" />
        </motion.a>

        {/* Call with pulse effect */}
        <motion.a
          href="tel:+1234567890" // Replace with your phone number
          className="p-4 rounded-full shadow-lg bg-transparent"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        >
          <FaPhoneAlt size={26} className="text-teal-600" />
        </motion.a>
      </div>
    </div>
  );
};

export default Banner;
