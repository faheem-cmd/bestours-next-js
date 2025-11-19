// pages/trips.js
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  FaEdit,
  FaTrash,
  FaTimes,
  FaCheck,
  FaPlus,
  FaWallet,
  FaPercentage,
  FaChartLine,
  FaPlane,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function TripsPage() {
  const router = useRouter();
  const userName = "Muhammed Faheem";

  const [loading, setLoading] = useState(true);

  // Trips state
  const [trips, setTrips] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Offer & finances
  const [offerPercentage, setOfferPercentage] = useState("");
  const [walletAmount, setWalletAmount] = useState("");
  const [totalRevenue, setTotalRevenue] = useState(0);

  // Trip form
  const [form, setForm] = useState({
    location: "",
    startDate: "",
    endDate: "",
    persons: "",
    amount: "",
    description: "",
  });

  useEffect(() => {
    // sample token check — keep existing behavior
    const token = localStorage.getItem("authToken");
    setTimeout(() => {
      if (!token) {
        // if you want redirect to login, enable this
        // router.replace('/');
        setLoading(false);
      } else {
        setLoading(false);
      }
    }, 250);
  }, [router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const validateForm = () => {
    if (!form.location.trim()) {
      alert("Trip location is required!");
      return false;
    }
    if (!form.startDate) {
      alert("Start date is required!");
      return false;
    }
    if (!form.endDate) {
      alert("End date is required!");
      return false;
    }
    if (!form.persons || Number(form.persons) <= 0) {
      alert("Number of persons must be greater than 0!");
      return false;
    }
    if (!form.amount || Number(form.amount) <= 0) {
      alert("Amount must be greater than 0!");
      return false;
    }
    return true;
  };

  const handleAddTrip = () => {
    if (!validateForm()) return;
    const newTrip = { ...form };
    setTrips((p) => [newTrip, ...p]);
    setTotalRevenue((r) => r + Number(form.amount));
    resetForm();
  };

  const handleEditTrip = (index) => {
    setEditIndex(index);
    setForm(trips[index]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateTrip = () => {
    if (!validateForm()) return;
    const newTrips = [...trips];
    const oldAmount = Number(newTrips[editIndex].amount || 0);
    const newAmount = Number(form.amount);
    newTrips[editIndex] = { ...form };
    setTrips(newTrips);
    setTotalRevenue((r) => r - oldAmount + newAmount);
    resetForm();
    setEditIndex(null);
  };

  const handleCancelEdit = () => {
    resetForm();
    setEditIndex(null);
  };

  const handleDeleteTrip = (index) => {
    if (!confirm("Delete this trip?")) return;
    const removedAmount = Number(trips[index].amount || 0);
    setTotalRevenue((r) => r - removedAmount);
    setTrips((p) => p.filter((_, i) => i !== index));
  };

  const resetForm = () =>
    setForm({
      location: "",
      startDate: "",
      endDate: "",
      persons: "",
      amount: "",
      description: "",
    });

  const handleSaveOffer = () => {
    if (!offerPercentage || Number(offerPercentage) <= 0) {
      alert("Offer percentage must be greater than 0!");
      return;
    }
    if (!walletAmount || Number(walletAmount) < 0) {
      alert("Wallet add should be zero or more!");
      return;
    }
    // Optionally apply walletAmount to wallet state
    alert(`Offer saved: ${offerPercentage}% — Wallet add ₹${walletAmount}`);
    setWalletAmount("");
    setOfferPercentage("");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-14 w-14 border-t-4 border-purple-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight">
              {userName}
            </h1>
            <p className="text-gray-500 mt-2">Your Travel Dashboard</p>
          </div>

          {/* Top small stat cards */}
          <div className="flex gap-6">
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl shadow-md px-6 py-5 flex items-center gap-4 min-w-[220px] border border-white"
            >
              <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
                <FaPlane size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-600">Total Trips</div>
                <div className="text-2xl font-bold text-gray-800">
                  {trips.length}
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl shadow-md px-6 py-5 flex items-center gap-4 min-w-[220px] border border-white"
            >
              <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
                <FaWallet size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-600">Wallet</div>
                <div className="text-2xl font-bold text-gray-800">
                  ₹{walletAmount ? Number(walletAmount) : 0}
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl shadow-md px-6 py-5 flex items-center gap-4 min-w-[220px] border border-white"
            >
              <div className="p-3 rounded-lg bg-green-100 text-green-600">
                <FaChartLine size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-600">Revenue</div>
                <div className="text-2xl font-bold text-gray-800">
                  ₹{totalRevenue}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Offer Management big gradient card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-600 to-blue-500 text-white p-8 rounded-3xl shadow-2xl mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <FaPercentage className="text-white text-2xl" />
              <h2 className="text-2xl font-semibold">Offer Management</h2>
            </div>
            <div className="text-sm opacity-90">Promotions & wallet tools</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm">Offer (%)</label>
              <input
                type="number"
                value={offerPercentage}
                onChange={(e) => setOfferPercentage(e.target.value)}
                placeholder="10"
                className="mt-2 p-3 w-full rounded-lg text-gray-900"
                min={0}
              />
            </div>

            <div>
              <label className="text-sm">Add Amount to Wallet (₹)</label>
              <input
                type="number"
                value={walletAmount}
                onChange={(e) => setWalletAmount(e.target.value)}
                placeholder="500"
                className="mt-2 p-3 w-full rounded-lg text-gray-900"
                min={0}
              />
            </div>

            <div>
              <label className="text-sm">Current Revenue</label>
              <div className="mt-2 p-3 rounded-lg bg-white/20 font-bold">{`₹${totalRevenue}`}</div>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={handleSaveOffer}
              className="px-6 py-2 rounded-lg bg-white text-purple-700 font-semibold shadow hover:opacity-90"
            >
              Save Offer
            </button>
          </div>
        </motion.div>

        {/* Add New Trip card (wider) */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-8 mb-8 border"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold">Add New Trip</h3>
            <div className="text-sm text-gray-500">Create quick booking</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-700">Trip Location *</label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Enter location"
                className="mt-2 p-3 border rounded-lg w-full"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                className="mt-2 p-3 border rounded-lg w-full"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">End Date *</label>
              <input
                type="date"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                className="mt-2 p-3 border rounded-lg w-full"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Persons *</label>
              <input
                type="number"
                name="persons"
                value={form.persons}
                onChange={handleChange}
                placeholder="1"
                className="mt-2 p-3 border rounded-lg w-full"
                min={1}
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Amount (₹) *</label>
              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                className="mt-2 p-3 border rounded-lg w-full"
                min={1}
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-gray-700">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Add trip description (optional)"
                className="mt-2 p-3 border rounded-lg w-full"
                rows={3}
              />
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            {editIndex === null ? (
              <button
                onClick={handleAddTrip}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow"
              >
                <FaPlus className="inline mr-2" /> Add Trip
              </button>
            ) : (
              <>
                <button
                  onClick={handleUpdateTrip}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg shadow"
                >
                  <FaCheck className="inline mr-2" /> Update Trip
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg shadow"
                >
                  <FaTimes className="inline mr-2" /> Cancel
                </button>
              </>
            )}
          </div>
        </motion.div>

        {/* Trips list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {trips.map((trip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden border"
              >
                <div className="p-5 space-y-2">
                  <h3 className="text-lg font-semibold">{trip.location}</h3>
                  <p className="text-sm text-gray-500">
                    <strong>Start:</strong> {trip.startDate}
                  </p>
                  <p className="text-sm text-gray-500">
                    <strong>End:</strong> {trip.endDate}
                  </p>
                  <p className="text-sm text-gray-500">
                    <strong>Persons:</strong> {trip.persons}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Amount:</strong> ₹{trip.amount}
                  </p>
                  {trip.description && (
                    <p className="text-sm text-gray-600">{trip.description}</p>
                  )}

                  <div className="flex justify-end gap-3 mt-3">
                    <button
                      onClick={() => handleDeleteTrip(index)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>

                    <button
                      onClick={() => handleEditTrip(index)}
                      className="text-blue-600 hover:text-blue-800"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
