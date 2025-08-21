import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaRobot, FaPaperPlane } from "react-icons/fa";
import { IoIosArrowUp } from "react-icons/io";
import BannerImg from "../assets/Banner_Img.jpg";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi, I'm Big Bay. May I help you?" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Automatic open/close
  useEffect(() => {
    const interval = setInterval(() => {
      setIsOpen(true);
      const timeout = setTimeout(() => setIsOpen(false), 4000); // Open for 4s
      return () => clearTimeout(timeout);
    }, 12000); // Repeat every 8s
    return () => clearInterval(interval);
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Thanks! We will get back to you soon." },
      ]);
    }, 1000);
  };

  return (
    <div className="fixed right-6 bottom-6 flex flex-col items-end gap-3 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col w-72 max-w-xs bg-white/30 backdrop-blur-md rounded-xl shadow-lg overflow-hidden border border-gray-200"
          >
            {/* Header */}
            <div className="bg-green-500 text-white px-4 py-2 font-semibold flex items-center justify-between">
              Big Bay
              <button onClick={() => setIsOpen(false)}>✕</button>
            </div>

            {/* Messages */}
            <div className="p-3 flex-1 overflow-y-auto h-64 space-y-2">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`${
                    msg.from === "bot"
                      ? "bg-gray-200 text-gray-900 self-start"
                      : "bg-green-500 text-white self-end"
                  } px-3 py-2 rounded-lg max-w-[80%]`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex items-center border-t border-gray-300 p-2 gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 bg-white/30 backdrop-blur-sm rounded-full px-3 py-2 text-gray-900 outline-none placeholder-gray-700"
                placeholder="Type a message..."
              />
              <button
                onClick={handleSend}
                className="bg-green-500 p-2 rounded-full text-white hover:bg-green-600 transition"
              >
                <FaPaperPlane />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        className="p-4 rounded-full shadow-lg bg-blue-600 flex items-center justify-center"
      >
        <FaRobot size={26} className="text-white" />
      </motion.button>
    </div>
  );
};

const Banner = () => {
  const [showScroll, setShowScroll] = useState(false);

  // Show scroll-to-top button
  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      className="relative w-full h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${BannerImg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Center Text */}
      <div className="relative flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-4xl md:text-7xl font-extrabold text-[#FFD700] drop-shadow-lg tracking-wide">
          Film
        </h1>
        <p className="mt-4 text-2xl md:text-3xl font-semibold text-white/90 italic drop-shadow-md">
          All about filmmaking!
        </p>
      </div>

      {/* ChatBot */}
      <ChatBot />

      {/* Scroll-to-top */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed right-0 top-1/2 p-4 rounded-l-full shadow-lg bg-transparent transform -translate-y-1/2 z-50 hover:scale-110 transition"
        >
          <IoIosArrowUp size={26} className="text-cyan-500" />
        </button>
      )}

      {/* WhatsApp */}
      <motion.a
        href="https://wa.me/9884683888"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed left-6 bottom-6 p-4 rounded-full shadow-lg bg-transparent z-50"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <FaWhatsapp size={28} className="text-green-500" />
      </motion.a>
    </div>
  );
};

export default Banner;
