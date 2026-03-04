"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactModal from "./ContactModal";

export const MainHero = () => {
  const [isOpen, setIsOpen] = useState(false);
  const backgroundImages = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2070&q=80",
    "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=2070&q=80",
    "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=2070&q=80",
  ];

  const sideImages = [
    "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=2070&q=80",
    "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=2070&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2070&q=80",
  ];

  const [bgIndex, setBgIndex] = useState(0);
  const [sideIndex, setSideIndex] = useState(0);

  // Auto-slide every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgroundImages.length);
      setSideIndex((prev) => (prev + 1) % sideImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full flex items-center justify-center min-h-[500px] md:min-h-[80vh] lg:min-h-[90vh] bg-center bg-cover overflow-hidden">
      {/* Crossfade Background */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={backgroundImages[bgIndex]}
            className="absolute inset-0 w-full h-full bg-center"
            style={{
              backgroundImage: `url(${backgroundImages[bgIndex]})`,
              backgroundColor: "rgba(0,0,0,0.2)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundBlendMode: "multiply",
              opacity: 1,
            }}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 1.1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{
              opacity: { duration: 1.2, ease: "easeInOut" },
              scale: { duration: 5, ease: "linear" }
            }}
          />
        </AnimatePresence>
      </div>

      {/* Darker Gradient Overlay */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/90 via-black/70 to-black/40" />

      {/* Floating Lights */}
      <motion.div
        className="absolute top-16 left-16 w-24 h-24 bg-cyan-400/20 blur-3xl rounded-full"
        animate={{ y: [0, 30, 0], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-32 h-32 bg-blue-400/20 blur-3xl rounded-full"
        animate={{ y: [0, -30, 0], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full px-6 md:px-20 py-16 md:py-20 gap-10">
        {/* Left Text */}
        <motion.div
          className="text-white w-full lg:w-1/2 flex flex-col items-start text-left"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-lg">
            Your Journey <br />
            <span className="text-cyan-300">Begins Here</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-200 max-w-lg">
            Discover breathtaking destinations and plan your next adventure with
            ease.
          </p>

          {/* Search Box */}
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                scale: [1, 1.02, 1],
                boxShadow: ["0 0 0px rgba(0,255,255,0)", "0 0 15px rgba(0,255,255,0.3)", "0 0 0px rgba(0,255,255,0)"]
              }}
              transition={{
                scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }}
              onClick={() => setIsOpen(true)}
              className="border-2 border-white text-white font-semibold text-lg px-8 py-3 rounded-xl transition-all duration-300 hover:bg-white hover:text-cyan-900"
            >
              Book Now
            </motion.button>
          </motion.div>

          {/* Travel Tags */}
          <div className="flex flex-wrap justify-start gap-3 mt-8">
            {[
              "✈️ Flight Booking",
              "🏨 Hotel Booking",
              "🗺️ Tourism Packages",
              "🚌 Travel Transfers",
            ].map((tag, i) => (
              <motion.span
                key={i}
                className="px-3 py-2 text-xs sm:text-sm bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-full cursor-pointer hover:bg-white/40 shadow-sm"
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 2 + (i * 0.5),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2
                }}
                whileHover={{ scale: 1.1 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Right Image Crossfade */}
        <motion.div
          className="hidden lg:flex w-full lg:w-1/2 relative rounded-[3rem] overflow-hidden shadow-2xl"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="w-full h-[420px] relative">
            <AnimatePresence mode="popLayout">
              <motion.img
                key={sideImages[sideIndex]}
                src={sideImages[sideIndex]}
                alt="Travel"
                className="absolute inset-0 w-full h-full object-cover rounded-[3rem]"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-[3rem]" />
          </div>
        </motion.div>
      </div>
      <ContactModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </section>
  );
};
