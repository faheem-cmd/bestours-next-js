"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  FaCreditCard,
  FaEnvelope,
  FaPhone,
  FaSuitcase,
  FaWallet,
  FaChartLine,
  FaUsers,
} from "react-icons/fa";
import { getMyReferrals, getUserPackageDetails } from "../api";

export default function TravelerProfileBeautiful({ userData }) {
  const { data: packageData } = getUserPackageDetails();

  const { data: myReferrals } = getMyReferrals();

  const [activeTab, setActiveTab] = useState("packages");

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

  // ── COUNTDOWN: find the nearest upcoming travelStartDate across all packages ──
  const nextTripDate = (() => {
    const dates = (packageData?.packages || [])
      .map((p) => p?.travelStartDate ? new Date(p.travelStartDate) : null)
      .filter((d) => d && d > new Date());
    if (dates.length === 0) return null;
    return dates.sort((a, b) => a - b)[0];
  })();

  const getDaysLeft = (targetDate) => {
    if (!targetDate) return null;
    const now = new Date();
    const diff = targetDate - now;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const [daysLeft, setDaysLeft] = useState(() => getDaysLeft(nextTripDate));

  useEffect(() => {
    if (!nextTripDate) return;
    setDaysLeft(getDaysLeft(nextTripDate));
    const timer = setInterval(() => {
      setDaysLeft(getDaysLeft(nextTripDate));
    }, 60 * 1000); // refresh every minute
    return () => clearInterval(timer);
  }, [nextTripDate]);

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 via-white to-blue-50 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
          {/* Avatar */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center text-white text-3xl font-bold shadow-xl">
              {getInitials(userData?.name)}
            </div>
            <h1 className="text-2xl font-semibold text-gray-900 mt-3 text-center">
              {userData?.name || ""}
            </h1>
          </div>

          {/* Wallet Card */}
          <div className="w-full lg:w-[60%] p-6 bg-gradient-to-r from-purple-600 to-blue-500 rounded-3xl text-white shadow-xl">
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
              <FaChartLine className="mx-auto text-purple-600 mb-2" />
              <p className="text-sm text-gray-500">{stat.label}</p>
              <h3 className="text-xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* ── COUNTDOWN BANNER ── */}
        {nextTripDate && daysLeft !== null && daysLeft > 0 && (
          <div
            style={{
              marginTop: "24px",
              background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #2563eb 100%)",
              borderRadius: "20px",
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              boxShadow: "0 10px 40px rgba(79,70,229,0.35)",
              flexWrap: "wrap",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Decorative pulse rings */}
            <div style={{
              position: "absolute", width: 180, height: 180, borderRadius: "50%",
              border: "2px solid rgba(255,255,255,0.08)",
              top: "-50px", right: "-30px", pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", width: 120, height: 120, borderRadius: "50%",
              border: "2px solid rgba(255,255,255,0.06)",
              bottom: "-40px", left: "-20px", pointerEvents: "none",
            }} />

            {/* Left: label */}
            <div style={{ position: "relative", zIndex: 1 }}>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "12px", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px" }}>
                ✈️ Next Trip
              </p>
              <p style={{ color: "#fff", fontSize: "15px", fontWeight: 600, margin: 0 }}>
                {nextTripDate.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>

            {/* Right: big countdown number */}
            <div style={{
              position: "relative",
              zIndex: 1,
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(8px)",
              borderRadius: "16px",
              padding: "14px 24px",
              textAlign: "center",
              border: "1px solid rgba(255,255,255,0.2)",
              minWidth: "140px",
            }}>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "11px", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", margin: "0 0 4px" }}>Days To Go</p>
              <div style={{ display: "flex", alignItems: "baseline", gap: "4px", justifyContent: "center" }}>
                <span style={{ fontSize: "42px", fontWeight: 900, color: "#ffffff", lineHeight: 1 }}>{daysLeft}</span>
                <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>days</span>
              </div>
            </div>
          </div>
        )}

        {/* MAIN GRID */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* CONTACT */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border h-fit">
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
                  <span className="text-purple-600">{item.icon}</span>
                  <span>{item.text || "N/A"}</span>
                </div>
              ))}
            </div>
          </div>

          {/* PACKAGES & REFERRALS SECTION */}
          <div className="lg:col-span-2">
            {/* TAB NAVIGATION */}
            <div className="mb-8">
              <div className="flex gap-2 border-b border-gray-200">
                <button
                  onClick={() => setActiveTab("packages")}
                  className={`relative px-6 py-3 font-semibold transition-colors ${
                    activeTab === "packages"
                      ? "text-indigo-600"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  <FaSuitcase className="inline mr-2" />
                  My Packages
                  {activeTab === "packages" && (
                    <motion.div
                      layoutId="activeTabProfile"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("referrals")}
                  className={`relative px-6 py-3 font-semibold transition-colors ${
                    activeTab === "referrals"
                      ? "text-indigo-600"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  <FaUsers className="inline mr-2" />
                  My Referrals
                  {activeTab === "referrals" && (
                    <motion.div
                      layoutId="activeTabProfile"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              </div>
            </div>

            {/* TAB CONTENT */}
            <AnimatePresence mode="wait">
              {/* PACKAGES TAB */}
              {activeTab === "packages" && (
                <motion.div
                  key="packages"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold mb-6">
                    Your Visited Packages
                  </h2>

                  {(!packageData?.packages ||
                    packageData.packages.length === 0) && (
                    <div className="bg-white p-10 rounded-2xl text-center shadow border">
                      <p className="text-gray-600">
                        ✈️ You haven't booked any trips yet
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {packageData?.packages?.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        whileHover={{ y: -4 }}
                        className="bg-white rounded-2xl shadow-lg hover:shadow-xl border overflow-hidden transition-all"
                      >
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-4 text-center">
                          <h3 className="text-white font-bold text-lg">
                            {item?.destination || "N/A"}
                          </h3>
                        </div>

                        <div className="p-5 text-sm space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <p>
                              <b>Guest Id:</b> {item?.guestId || "N/A"}
                            </p>
                            <p>
                              <b>Type Of Group: </b>{" "}
                              {item?.typeOfGroup || "N/A"}
                            </p>
                            <p>
                              <b>Hotel: </b> {item?.hotels || "N/A"}
                            </p>
                            <p>
                              <b>Persons:</b> {item?.numberOfMembers || "N/A"}
                            </p>
                            <p>
                              <b>No of Rooms:</b> {item?.numberOfRooms || "N/A"}
                            </p>
                            <p>
                              <b>Meals:</b> {item?.meals || "N/A"}
                            </p>
                            <p>
                              <b>Transpotation:</b>
                              {item?.transpotation || "N/A"}
                            </p>
                            <p>
                              <b>Start Date:</b>{" "}
                              {item?.travelStartDate
                                ? new Date(
                                    item.travelStartDate
                                  ).toLocaleDateString("en-GB")
                                : "N/A"}
                            </p>
                            <p>
                              <b>End Date:</b>{" "}
                              {item?.travelEndDate
                                ? new Date(
                                    item.travelEndDate
                                  ).toLocaleDateString("en-GB")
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
                            <b>Note:</b>{" "}
                            {item?.specialNote ?? "No special notes"}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* REFERRALS TAB */}
              {activeTab === "referrals" && (
                <motion.div
                  key="referrals"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold mb-6">Your Referrals</h2>

                  {(!myReferrals?.data || myReferrals?.data?.length === 0) && (
                    <div className="bg-white p-10 rounded-2xl text-center shadow border">
                      <p className="text-gray-600">
                        🤝 You haven't referred anyone yet
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {myReferrals?.data?.map((referral, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        whileHover={{ y: -4 }}
                        className="bg-white rounded-2xl shadow-lg hover:shadow-xl border overflow-hidden transition-all"
                      >
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-4 text-center">
                          <h3 className="text-white font-bold text-lg">
                            {referral?.guestName || "N/A"}
                          </h3>
                        </div>

                        <div className="p-5 text-sm space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <p>
                              <b>Package:</b> {referral?.package || "N/A"}
                            </p>
                            <p>
                              <b>Members:</b>{" "}
                              {referral?.numberOfMembers || "N/A"}
                            </p>
                            <p className="col-span-2">
                              <b>Travel Date:</b>{" "}
                              {referral?.travelDate
                                ? new Date(
                                    referral.travelDate
                                  ).toLocaleDateString("en-GB")
                                : "N/A"}
                            </p>
                          </div>

                          <div className="bg-gray-50 p-4 rounded-xl border">
                            <div className="flex items-center gap-2">
                              <FaPhone className="text-purple-600" />
                              <span>{referral?.contactNumber || "N/A"}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
