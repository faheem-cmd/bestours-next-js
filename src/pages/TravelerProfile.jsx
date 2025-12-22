"use client";

import { motion } from "framer-motion";
import {
  FaCreditCard,
  FaEnvelope,
  FaPhone,
  FaSuitcase,
  FaWallet,
  FaChartLine,
} from "react-icons/fa";
import { getUserPackageDetails } from "../api";

export default function TravelerProfileBeautiful({ userData }) {
  const { data: packageData } = getUserPackageDetails();

  const getInitials = (name) => {
    if (!name) return "";
    const parts = name.trim().split(" ");
    const first = parts[0]?.charAt(0) || "";
    const last = parts[parts.length - 1]?.charAt(0) || "";
    return (first + last).toUpperCase();
  };

  // ✅ REAL DATA ONLY (no fake values)
  const totalTrips = packageData?.packageCount || 0;

  const totalSpend =
    packageData?.packages?.reduce(
      (sum, p) => sum + Number(p?.packageAmount || 0),
      0
    ) || 0;

  const wallet = Number(packageData?.addAmountToWallet || 0);
  const discount = Number(packageData?.offerPercentage || 0);

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 via-white to-purple-50 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
          {/* Avatar */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-xl">
              {getInitials(userData?.name)}
            </div>
            <h1 className="text-2xl font-semibold text-gray-900 mt-3 text-center">
              {userData?.name || ""}
            </h1>
          </div>

          {/* Wallet Card */}
          <div className="w-full lg:w-[60%] p-6 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl text-white shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <FaWallet />
              <h2 className="text-lg font-semibold">Wallet Overview</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-white/20 p-4 rounded-xl">
                <p className="text-xs opacity-80">Wallet Balance</p>
                <h3 className="text-xl font-bold">₹{wallet}</h3>
              </div>

              <div className="bg-white/20 p-4 rounded-xl">
                <p className="text-xs opacity-80">Current Discount</p>
                <h3 className="text-xl font-bold">{discount}%</h3>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ STATS (REAL ONLY) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: "Total Trips", value: totalTrips },
            { label: "Total Spend", value: `₹${totalSpend}` },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl shadow text-center border"
            >
              <FaChartLine className="mx-auto text-indigo-600 mb-2" />
              <p className="text-sm text-gray-500">{stat.label}</p>
              <h3 className="text-xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* MAIN GRID */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* CONTACT */}
          <div className="bg-white/80 p-6 rounded-2xl shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Contact Info</h2>
            <div className="space-y-4 text-sm">
              {[
                { icon: <FaPhone />, text: userData?.phone },
                { icon: <FaEnvelope />, text: userData?.email },
                { icon: <FaCreditCard />, text: userData?.card_number },
                {
                  icon: <FaSuitcase />,
                  text: `${totalTrips} Trips Completed`,
                },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3 items-center">
                  <span className="text-indigo-600">{item.icon}</span>
                  <span>{item.text || "N/A"}</span>
                </div>
              ))}
            </div>
          </div>

          {/* PACKAGES */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Your Visited Packages</h2>

            {(!packageData?.packages || packageData.packages.length === 0) && (
              <div className="bg-white p-10 rounded-2xl text-center shadow border">
                <p className="text-gray-600">
                  ✈️ You haven’t booked any trips yet
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {packageData?.packages?.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-3xl shadow-md hover:shadow-xl border overflow-hidden transition-all"
                >
                  <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-center">
                    <h3 className="text-white font-bold text-lg">
                      {item?.destination || "N/A"}
                    </h3>
                  </div>

                  <div className="p-5 text-sm space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <p>
                        <b>Hotel:</b> {item?.hotels || "N/A"}
                      </p>
                      <p>
                        <b>Persons:</b> {item?.numberOfMembers || "N/A"}
                      </p>
                      <p>
                        <b>Start:</b>{" "}
                        {item?.travelStartDate
                          ? new Date(item.travelStartDate).toLocaleDateString(
                              "en-GB"
                            )
                          : "N/A"}
                      </p>
                      <p>
                        <b>End:</b>{" "}
                        {item?.travelEndDate
                          ? new Date(item.travelEndDate).toLocaleDateString(
                              "en-GB"
                            )
                          : "N/A"}
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl border">
                      <div className="flex justify-between">
                        <span>Total</span>
                        <b>₹{item?.packageAmount || 0}</b>
                      </div>
                      <div className="flex justify-between">
                        <span>Advance</span>
                        <span>₹{item?.advanceAmount ?? "N/A"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Balance</span>
                        <span>₹{item?.balanceAmount ?? "N/A"}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 text-xs">
                      <b>Note:</b> {item?.specialNote ?? "No special notes"}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ABOUT */}
        {/* <div className="mt-10 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-2">About</h2>
          <p className="text-gray-700 text-sm">
            Passionate traveler who loves exploring beaches and mountains.
          </p>
        </div> */}
      </div>
    </div>
  );
}
