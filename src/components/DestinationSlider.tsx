"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  {
    id: 1,
    title: "Andaman",
    subtitle: "Explore the Beauty of Island",
    description: "Where history meets adventure",
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1353&q=80",
  },
  {
    id: 2,
    title: "Delhi",
    subtitle: "Experience the Culture",
    description: "A perfect blend of history and modernity",
    imageUrl:
      "https://images.unsplash.com/photo-1504198266285-165a9f25eaa9?auto=format&fit=crop&w=1353&q=80",
  },
  {
    id: 3,
    title: "Kerala",
    subtitle: "God’s Own Country",
    description: "Backwaters, hills, and serenity",
    imageUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1353&q=80",
  },
];

export default function DestinationSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="relative w-full flex justify-center items-center overflow-hidden py-10">
      {/* Cards */}
      <div className="flex items-center justify-center space-x-[-150px] transition-all">
        {images.map((item, index) => {
          const isActive = index === activeIndex;
          const isLeft =
            index === (activeIndex - 1 + images.length) % images.length;
          const isRight = index === (activeIndex + 1) % images.length;

          return (
            <motion.div
              key={item.id}
              className={`relative rounded-2xl overflow-hidden shadow-lg cursor-pointer transition-all duration-500 ${
                isActive
                  ? "z-20 scale-100 opacity-100"
                  : "z-10 scale-90 opacity-50"
              }`}
              onClick={() => setActiveIndex(index)}
              animate={{
                scale: isActive ? 1 : 0.9,
                opacity: isActive ? 1 : 0.5,
              }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-[350px] h-[450px] relative">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h2 className="text-3xl font-bold">{item.title}</h2>
                  <p className="text-sm uppercase tracking-wide">
                    {item.subtitle}
                  </p>
                  <p className="mt-2 text-sm">{item.description}</p>
                  <button className="mt-4 bg-blue-400 px-6 py-2 rounded-full font-semibold hover:bg-blue-500 transition">
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-10 bg-white/70 hover:bg-white rounded-full p-3 shadow"
      >
        ◀
      </button>
      <button
        onClick={handleNext}
        className="absolute right-10 bg-white/70 hover:bg-white rounded-full p-3 shadow"
      >
        ▶
      </button>
    </div>
  );
}
