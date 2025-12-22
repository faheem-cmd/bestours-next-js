"use client";
import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import heroImg from "./im2.jpg";
import ContactModal from "./ContactModal";

const HeroSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px 0px -100px 0px",
  });
  // margin adjusts when animation triggers (like rootMargin in IntersectionObserver)

  return (
    <section
      ref={ref}
      className="relative overflow-hidden px-6 md:px-12 py-16 flex flex-col-reverse md:flex-row items-center justify-between gap-10 max-w-7xl mx-auto"
    >
      {/* ✈️ Airplane */}
      <motion.span
        initial={{ x: "-20%", y: 100, opacity: 0 }}
        animate={isInView ? { x: "120%", y: -100, opacity: 1 } : {}}
        transition={{ duration: 4, ease: "easeInOut" }}
        className="absolute top-0 left-0 text-5xl md:text-6xl pointer-events-none"
      >
        ✈️
      </motion.span>

      {/* Left Text */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="md:w-1/2 text-center md:text-left"
      >
        <p className="text-orange-500 italic mb-3 text-lg">Get to know us</p>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
          Helping You Make <br /> The Best Memories
        </h1>
        <p className="text-gray-600 leading-relaxed text-base md:text-lg mb-6">
          We are a passionate team based in Kerala, dedicated to curating
          unforgettable travel experiences for adventurers and explorers from
          around the globe.
        </p>
        <motion.button
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          style={{ height: 48, minWidth: 180 }} // bigger height and min width
          className="inline-flex items-center justify-center gap-2 px-6 rounded-full text-white text-base font-medium bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-blue-500 shadow-md hover:shadow-lg transition-all duration-200"
        >
          Book Now
        </motion.button>
      </motion.div>

      {/* Right Image */}
      <motion.div
        initial={{ opacity: 0, x: 60, scale: 0.95 }}
        animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="md:w-1/2 flex justify-center relative"
      >
        <div className="relative w-[350px] md:w-[450px] aspect-square">
          <Image src={heroImg} alt="Top Destination" width={400} height={400} />
        </div>
      </motion.div>
      <ContactModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </section>
  );
};

export default HeroSection;
