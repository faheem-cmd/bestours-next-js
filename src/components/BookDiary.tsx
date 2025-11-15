"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

const travelData = [
  {
    title: "✈️ Paris Trip",
    description: "The city of lights, love and croissants.",
    details: [
      "🛂 Passport ready",
      "🏨 Hotel near Eiffel",
      "🚆 Metro pass",
      "🥐 Food tour",
    ],
  },
  {
    title: "🏔️ Swiss Alps",
    description: "Snow peaks, scenic trains and cozy cabins.",
    details: [
      "🧳 Winter gear packed",
      "🚠 Mountain train booked",
      "🏡 Cabin stay confirmed",
    ],
  },
  {
    title: "🏝️ Bali Escape",
    description: "Beaches, temples and waterfalls.",
    details: [
      "🌴 Resort booked",
      "🛵 Scooter rental",
      "🍜 Street food list ready",
    ],
  },
];

const TravelDiary = () => {
  const [openBook, setOpenBook] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gray-100">
      <h2 className="text-center text-3xl font-bold mb-10">
        My Travel Diaries 📔
      </h2>

      <div className="flex gap-8 overflow-x-auto px-6 no-scrollbar">
        {travelData.map((trip, index) => (
          <motion.div
            key={index}
            className="flex-shrink-0 relative"
            style={{
              width: 400,
              height: 400,
              perspective: 1600,
            }}
            animate={{
              rotateX: [0, 2, 0],
              rotateZ: [0, -1, 0],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 5,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "mirror",
            }}
          >
            <motion.div
              onClick={() => setOpenBook(openBook === index ? null : index)}
              initial={false}
              animate={{
                rotateY: openBook === index ? -150 : 0,
              }}
              transition={{
                duration: 1.2,
                ease: [0.77, 0, 0.175, 1],
              }}
              style={{
                width: "100%",
                height: "100%",
                transformStyle: "preserve-3d",
                position: "relative",
                cursor: "pointer",
              }}
            >
              {/* FRONT COVER */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1350&q=80')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderRadius: 16,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  backfaceVisibility: "hidden",
                }}
              >
                <div className="text-center bg-black/40 backdrop-blur-sm px-4 py-2 rounded-lg">
                  <div className="text-4xl mb-2">📔</div>
                  <h3 className="text-xl font-bold">{trip.title}</h3>
                  <p className="text-sm opacity-80 mt-1">Tap to open</p>
                </div>
              </div>

              {/* INSIDE PAGE */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "white",
                  borderRadius: 16,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  padding: 20,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <h3 className="text-xl font-bold mb-2">{trip.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {trip.description}
                  </p>
                  <ul className="list-disc ml-4 text-gray-800 text-sm space-y-1">
                    {trip.details.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert("Booking started 🧳");
                    }}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
                  >
                    Book
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert("Itinerary saved 📝");
                    }}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg shadow hover:bg-gray-300 transition"
                  >
                    Save
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TravelDiary;
