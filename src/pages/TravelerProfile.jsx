"use client";

import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCreditCard,
  FaSuitcase,
  FaWallet,
  FaGift,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function TravelerProfileBeautiful() {
  const traveler = {
    name: "Muhammed Faheem",
    phone: "+91 98765 43210",
    email: "faheem@example.com",
    address: "Kochi, Kerala, India",
    cardNumber: "**** **** **** 2213",
    trips: 18,
    about:
      "Passionate traveler who loves beaches, mountains, and exploring new cultures. Always seeking new experiences and adventures.",
    walletBalance: 12500,
    spent: 48200,
    cashbackPercent: 12,
    offers: [
      {
        title: "20% OFF Dubai Packages",
        desc: "Winter deal for premium members",
        color: "from-[#7F00FF] to-[#E100FF]",
      },
      {
        title: "₹1500 Cashback on Maldives",
        desc: "Instant cashback on booking",
        color: "from-[#0093E9] to-[#80D0C7]",
      },
    ],
    visited: [
      {
        place: "Dubai",
        img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      },
      {
        place: "Maldives",
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      },
      {
        place: "Bali",
        img: "https://images.unsplash.com/photo-1529927066849-512192bda257?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  };

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 via-white to-purple-50 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-6">
        {/* HEADER ROW — avatar + name + wallet */}
        <div className="flex flex-col lg:flex-row gap-10 items-center justify-between">
          {/* Avatar + Name */}
          <div className="flex flex-col items-center">
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 120 }}
              src="https://i.pravatar.cc/160?img=12"
              className="w-28 h-28 lg:w-36 lg:h-36 rounded-full shadow-2xl border-4 border-white"
            />

            <motion.h1
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-3xl font-semibold text-gray-900 mt-4"
            >
              {traveler.name}
            </motion.h1>
          </div>

          {/* Wallet Overview */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full lg:w-[60%] p-6 bg-gradient-to-br from-indigo-600 to-purple-600 
            rounded-3xl text-white shadow-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaWallet size={26} />
              <h2 className="text-xl font-semibold">Wallet Overview</h2>
            </div>

            <div className="grid grid-cols-3 gap-5 text-center">
              {/* Balance */}
              <div className="bg-white/20 p-4 rounded-xl backdrop-blur-md">
                <p className="text-xs opacity-90">Balance</p>
                <h3 className="text-2xl font-bold">
                  ₹{traveler.walletBalance}
                </h3>
              </div>

              {/* Spent */}
              <div className="bg-white/20 p-4 rounded-xl backdrop-blur-md">
                <p className="text-xs opacity-90">Spent</p>
                <h3 className="text-2xl font-bold">₹{traveler.spent}</h3>
              </div>

              {/* Cashback */}
              <div className="bg-white/20 p-4 rounded-xl backdrop-blur-md">
                <p className="text-xs opacity-90">Cashback</p>
                <h3 className="text-2xl font-bold">
                  {traveler.cashbackPercent}%
                </h3>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CONTACT + OFFERS + VISITED — All in horizontal sections */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* CONTACT CARD */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-1 bg-white/70 backdrop-blur-xl p-6 rounded-2xl shadow-xl h-fit"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Contact Info
            </h2>

            <div className="space-y-4">
              {[
                {
                  icon: <FaPhone className="text-indigo-600" />,
                  text: traveler.phone,
                },
                {
                  icon: <FaEnvelope className="text-indigo-600" />,
                  text: traveler.email,
                },
                {
                  icon: <FaMapMarkerAlt className="text-indigo-600" />,
                  text: traveler.address,
                },
                {
                  icon: <FaCreditCard className="text-indigo-600" />,
                  text: traveler.cardNumber,
                },
                {
                  icon: <FaSuitcase className="text-indigo-600" />,
                  text: `${traveler.trips} Trips Completed`,
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-3 text-gray-800"
                >
                  {item.icon}
                  <span className="font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* SPECIAL OFFERS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-1 lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaGift size={20} className="text-pink-600" />
              <h2 className="text-xl font-semibold text-gray-900">
                Special Offers
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {traveler.offers.map((offer, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className={`p-6 rounded-2xl shadow-xl text-white bg-gradient-to-r ${offer.color}`}
                >
                  <h3 className="text-lg font-bold">{offer.title}</h3>
                  <p className="opacity-90 mt-1 text-sm">{offer.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ABOUT + VISITED */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ABOUT SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-1 bg-white/80 shadow-xl rounded-2xl p-6 backdrop-blur-xl h-fit"
          >
            <h2 className="text-xl font-semibold mb-2 text-gray-900">About</h2>
            <p className="text-gray-700 leading-relaxed">{traveler.about}</p>
          </motion.div>

          {/* VISITED PLACES */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-2"
          >
            <h2 className="text-xl font-semibold mb-4 text-gray-900">
              Visited Locations
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {traveler.visited.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.04 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  <img src={item.img} className="h-36 w-full object-cover" />
                  <div className="p-3 font-medium text-gray-800 text-center">
                    {item.place}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
