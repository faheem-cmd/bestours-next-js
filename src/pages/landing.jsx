"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NextSeo } from "next-seo";
import {
  FaHotel,
  FaBus,
  FaCompass,
  FaTicketAlt,
  FaUtensils,
  FaUserTie,
  FaHeadset,
  FaWhatsapp,
  FaPhoneAlt,
  FaStar,
} from "react-icons/fa";

const LANDING_PACKAGES = [
  {
    country: "Bali",
    image_url: "https://wallpapercave.com/wp/wp12444906.jpg",
    duration: "5d4n",
    price: "19,900/-",
    priceUnit: "per person",
    flight: "Without flight",
    inclusions: [
      "Accommodation",
      "Transportation",
      "Sightseeing",
      "Entry tickets",
      "Meal plan",
      "Tour manager",
      "24/7 Assistance",
    ],
  },
  {
    country: "Thailand",
    image_url: "https://wallpapercave.com/wp/wp10264186.jpg",
    duration: "4d3n",
    price: "20,800",
    priceUnit: "Per person",
    flight: "Without flight",
    inclusions: [
      "Accommodation",
      "Transportation",
      "Sightseeing",
      "Entry tickets",
      "Meal plan",
      "Tour manager",
      "24/7 Assistance",
    ],
  },
  {
    country: "Vietnam",
    image_url: "https://wallpapercave.com/wp/wp7311702.jpg",
    duration: "4d3n",
    price: "22,800",
    priceUnit: "Per person",
    flight: "Without flight",
    inclusions: [
      "Accommodation",
      "Transportation",
      "Sightseeing",
      "Entry tickets",
      "Meal plan",
      "Tour manager",
      "24/7 Assistance",
    ],
  },
];

const INCLUSION_ICONS = {
  "Accommodation": <FaHotel style={{ marginRight: "5px", color: "#10b981", flexShrink: 0, fontSize: "13px" }} />,
  "Transportation": <FaBus style={{ marginRight: "5px", color: "#10b981", flexShrink: 0, fontSize: "13px" }} />,
  "Sightseeing": <FaCompass style={{ marginRight: "5px", color: "#10b981", flexShrink: 0, fontSize: "13px" }} />,
  "Entry tickets": <FaTicketAlt style={{ marginRight: "5px", color: "#10b981", flexShrink: 0, fontSize: "13px" }} />,
  "Meal plan": <FaUtensils style={{ marginRight: "5px", color: "#10b981", flexShrink: 0, fontSize: "13px" }} />,
  "Tour manager": <FaUserTie style={{ marginRight: "5px", color: "#10b981", flexShrink: 0, fontSize: "13px" }} />,
  "24/7 Assistance": <FaHeadset style={{ marginRight: "5px", color: "#10b981", flexShrink: 0, fontSize: "13px" }} />,
  "24*7 assistance": <FaHeadset style={{ marginRight: "5px", color: "#10b981", flexShrink: 0, fontSize: "13px" }} />,
};

const FEATURES = [
  { icon: "✈️", title: "Expert Trip Planning", desc: "Customised itineraries crafted by experienced travel experts." },
  { icon: "🏨", title: "Premium Stays", desc: "Hand-picked hotels and resorts across every destination." },
  { icon: "🔒", title: "100% Safe Travel", desc: "Safe, insured, and stress-free travel from start to finish." },
  { icon: "💬", title: "24/7 Support", desc: "We are always reachable whenever you need us." },
];

const FADE_UP = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// Shared WhatsApp form fields helper
function buildWhatsAppMessage({ name, destination, travelMonth, members, whatsapp }) {
  return encodeURIComponent(
    `Hi Bestours! 👋\n\nI'd like to enquire about a trip.\n\n` +
    `👤 Name: ${name}\n` +
    `📍 Destination: ${destination}\n` +
    `📅 Travel Month: ${travelMonth}\n` +
    `👥 Number of Members: ${members}\n` +
    `📱 My WhatsApp: ${whatsapp}\n\nPlease send me the best package details. Thank you!`
  );
}

const WHATSAPP_NUMBER = "919778392081";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function InquiryForm({ onSuccess }) {
  const [name, setName] = useState("");
  const [destination, setDestination] = useState("");
  const [travelMonth, setTravelMonth] = useState("");
  const [members, setMembers] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState({});

  const inputStyle = (hasError) => ({
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: hasError ? "1.5px solid #ef4444" : "1.5px solid #d1d5db",
    background: "#ffffff",
    color: "#1f2937",
    fontSize: "15px",
    outline: "none",
    fontFamily: "'Inter', sans-serif",
  });

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!destination.trim()) errs.destination = "Destination is required";
    if (!travelMonth) errs.travelMonth = "Please select travel month";
    if (!members || Number(members) < 1) errs.members = "Number of members is required";
    if (!whatsapp.trim()) errs.whatsapp = "WhatsApp number is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const msg = buildWhatsAppMessage({ name, destination, travelMonth, members, whatsapp });
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    if (onSuccess) onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      {/* Name */}
      <div>
        <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle(errors.name)} />
        {errors.name && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.name}</p>}
      </div>

      {/* Destination */}
      <div>
        <input type="text" placeholder="Destination (e.g. Bali, Thailand)" value={destination} onChange={(e) => setDestination(e.target.value)} style={inputStyle(errors.destination)} />
        {errors.destination && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.destination}</p>}
      </div>

      {/* Travel Month */}
      <div>
        <select value={travelMonth} onChange={(e) => setTravelMonth(e.target.value)} style={{ ...inputStyle(errors.travelMonth), appearance: "auto" }}>
          <option value="">Select Travel Month</option>
          {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        {errors.travelMonth && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.travelMonth}</p>}
      </div>

      {/* Number of Members */}
      <div>
        <input type="number" min="1" placeholder="Number of Members" value={members} onChange={(e) => setMembers(e.target.value)} style={inputStyle(errors.members)} />
        {errors.members && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.members}</p>}
      </div>

      {/* WhatsApp Number */}
      <div>
        <input type="tel" placeholder="Your WhatsApp Number" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} style={inputStyle(errors.whatsapp)} />
        {errors.whatsapp && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.whatsapp}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        style={{
          padding: "15px",
          borderRadius: "50px",
          background: "linear-gradient(135deg, #25D366 0%, #1DA851 100%)",
          color: "#ffffff",
          fontWeight: 700,
          fontSize: "16px",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 6px 20px rgba(37,211,102,0.3)",
          transition: "transform 0.2s",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
        }}
      >
        <FaWhatsapp size={18} /> Send Inquiry on WhatsApp
      </button>
    </form>
  );
}

// Book Now Modal
function BookNowModal({ dest, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(4px)",
          zIndex: 99999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: "#ffffff",
            borderRadius: "24px",
            padding: "36px 32px",
            maxWidth: "460px",
            width: "100%",
            boxShadow: "0 30px 80px rgba(0,0,0,0.25)",
            position: "relative",
            maxHeight: "90vh",
            overflowY: "auto",
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              background: "#f1f5f9",
              border: "none",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              cursor: "pointer",
              fontSize: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#64748b",
            }}
          >✕</button>

          {/* Header */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
              <div style={{
                background: "linear-gradient(135deg, #25D366, #1DA851)",
                borderRadius: "10px",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <FaWhatsapp size={20} color="#fff" />
              </div>
              <h3 style={{ fontSize: "22px", fontWeight: 800, color: "#111827", margin: 0 }}>
                Book Now
              </h3>
            </div>
            {dest && (
              <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>
                Enquiring about <strong style={{ color: "#0077d8" }}>{dest}</strong> — we'll reply on WhatsApp!
              </p>
            )}
            {!dest && (
              <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>Fill in details and we'll reply on WhatsApp!</p>
            )}
          </div>

          <InquiryForm onSuccess={onClose} prefillDestination={dest} />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}



export default function LandingPage() {
  const [modalDest, setModalDest] = useState(null); // null = closed, string = dest name

  const openModal = (destName) => setModalDest(destName || "");
  const closeModal = () => setModalDest(null);

  return (
    <>
      {/* Book Now Modal */}
      {modalDest !== null && <BookNowModal dest={modalDest} onClose={closeModal} />}

      <NextSeo
        title="Plan Your Dream Trip | Bestours"
        description="Explore international & domestic travel packages with Bestours. Expert planning, premium stays, and unforgettable experiences."
      />

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Inter', 'Segoe UI', sans-serif; }
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');

        .dest-card { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .dest-card:hover { box-shadow: 0 20px 40px rgba(0, 80, 200, 0.08); transform: translateY(-8px); }
        .dest-card:hover .dest-img { transform: scale(1.09) rotate(1deg); }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .float-anim { animation: float 4s ease-in-out infinite; }

        @keyframes drift {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -40px) scale(1.08); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        .drift-anim-1 { animation: drift 20s ease-in-out infinite alternate; }
        .drift-anim-2 { animation: drift 25s ease-in-out infinite alternate-reverse; }

        .shine-text {
          background: linear-gradient(120deg, #111827 0%, #111827 40%, #0d9dff 50%, #111827 60%, #111827 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shine 7s linear infinite;
        }
        @keyframes shine {
          0% { background-position: 100% center; }
          100% { background-position: -100% center; }
        }

        .book-now-btn { transition: all 0.3s ease; }
        .dest-card:hover .book-now-btn { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(13, 157, 255, 0.35); }
      `}</style>

      <div style={{ background: "#ffffff", minHeight: "100vh", color: "#1f2937", fontFamily: "'Inter', sans-serif" }}>

        {/* ── HERO ── */}
        <section
          style={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            padding: "40px 20px",
          }}
        >
          {/* Hero background */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url('https://wallpapercave.com/wp/wp7311702.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.12,
              zIndex: 0,
            }}
          />
          {/* Gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, rgba(224, 242, 254, 0.9) 0%, rgba(255, 255, 255, 0.85) 60%, rgba(240, 249, 255, 0.85) 100%)",
              zIndex: 1,
            }}
          />

          {/* Floating blobs with slow drift */}
          <div className="drift-anim-1" style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(13,157,255,0.08) 0%, transparent 70%)", top: "-100px", left: "-100px", zIndex: 1 }} />
          <div className="drift-anim-2" style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,119,216,0.06) 0%, transparent 70%)", bottom: "50px", right: "-50px", zIndex: 1 }} />

          <div style={{ position: "relative", zIndex: 2, maxWidth: "900px", textAlign: "center" }}>
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="float-anim"
              style={{ marginBottom: "32px" }}
            >
              <img src="/logo.png" alt="Bestours" style={{ height: "60px", width: "auto", filter: "drop-shadow(0 4px 12px rgba(0,119,216,0.25))" }} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{
                display: "inline-block",
                background: "rgba(0,119,216,0.08)",
                border: "1px solid rgba(0,119,216,0.25)",
                borderRadius: "50px",
                padding: "6px 20px",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "#0077d8",
                marginBottom: "24px",
              }}
            >
              ✈️ Your Next Adventure Starts Here
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="shine-text"
              style={{
                fontSize: "clamp(38px, 7vw, 78px)",
                fontWeight: 900,
                lineHeight: 1.1,
                marginBottom: "24px",
              }}
            >
              Travel With The Best
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              style={{
                fontSize: "clamp(15px, 2.5vw, 20px)",
                color: "#4b5563",
                maxWidth: "600px",
                margin: "0 auto 40px",
                lineHeight: 1.7,
              }}
            >
              Handcrafted international & domestic tour packages tailored just for you — with expert guides, premium stays, and memories that last a lifetime.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,119,216,0.35)" }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: "16px 40px",
                  borderRadius: "50px",
                  background: "linear-gradient(135deg, #0d9dff, #0055cc)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "16px",
                  textDecoration: "none",
                  boxShadow: "0 8px 30px rgba(0,119,216,0.3)",
                  display: "inline-block",
                }}
              >
                Plan My Trip 🗺️
              </motion.a>
              <motion.a
                href="#destinations"
                whileHover={{ scale: 1.05, background: "rgba(0,119,216,0.1)", borderColor: "rgba(0,119,216,0.4)" }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: "16px 40px",
                  borderRadius: "50px",
                  background: "rgba(0,119,216,0.06)",
                  border: "1.5px solid rgba(0,119,216,0.2)",
                  color: "#0077d8",
                  fontWeight: 600,
                  fontSize: "16px",
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                Explore Packages
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              style={{
                display: "flex",
                gap: "40px",
                justifyContent: "center",
                flexWrap: "wrap",
                marginTop: "60px",
                padding: "24px 32px",
                background: "rgba(255, 255, 255, 0.7)",
                borderRadius: "20px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 10px 30px rgba(0, 80, 200, 0.05)",
                backdropFilter: "blur(10px)",
              }}
            >
              {[
                { num: "500+", label: "Happy Travelers" },
                { num: "40+", label: "Destinations" },
                { num: "5★", label: "Rated Service" },
                // { num: "10+", label: "Years Experience" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "28px", fontWeight: 800, color: "#0077d8" }}>{s.num}</div>
                  <div style={{ fontSize: "13px", color: "#6b7280", marginTop: "2px" }}>{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section style={{ padding: "80px 20px", background: "linear-gradient(180deg, #ffffff, #f8fafc)" }}>
          <motion.div
            variants={FADE_UP}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "52px" }}
          >
            <h2 style={{ fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 800, color: "#111827", marginBottom: "12px" }}>
              Why Choose <span style={{ color: "#0077d8" }}>Bestours?</span>
            </h2>
            <p style={{ color: "#6b7280", fontSize: "16px" }}>We don't just plan trips — we craft unforgettable experiences.</p>
          </motion.div>

          <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "24px" }}>
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                variants={FADE_UP}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -8, boxShadow: "0 12px 30px rgba(0, 80, 200, 0.08)" }}
                transition={{ delay: i * 0.05 }}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "20px",
                  padding: "32px 24px",
                  textAlign: "center",
                  boxShadow: "0 4px 20px rgba(0, 80, 200, 0.04)",
                  cursor: "default",
                }}
              >
                <div style={{ fontSize: "44px", marginBottom: "16px" }}>{f.icon}</div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#111827", marginBottom: "10px" }}>{f.title}</h3>
                <p style={{ fontSize: "14px", color: "#6b7280", lineHeight: 1.6 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── DESTINATIONS ── */}
        <section id="destinations" style={{ padding: "80px 20px", background: "#f8fafc" }}>
          <motion.div
            variants={FADE_UP}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "52px" }}
          >
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, color: "#111827", marginBottom: "12px" }}>
              International Packages <span style={{ color: "#0077d8" }}>starting at 19,900/-</span>
            </h2>
            <p style={{ color: "#6b7280", fontSize: "16px", maxWidth: "600px", margin: "0 auto" }}>
              Explore our highly-curated international packages with premium stays and transfers included.
            </p>
          </motion.div>

          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" }}>
            {LANDING_PACKAGES.map((dest, i) => (
              <motion.div
                key={dest.country}
                variants={FADE_UP}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="dest-card"
                style={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  background: "#ffffff",
                  border: "1px solid #e8edf5",
                  boxShadow: "0 10px 30px rgba(0, 80, 200, 0.04)",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                {/* Image and badges overlay */}
                <div style={{ height: "160px", overflow: "hidden", position: "relative" }}>
                  <img
                    src={dest.image_url}
                    alt={dest.country}
                    className="dest-img"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />
                  {/* Floating Rating Badge */}
                  <div style={{
                    position: "absolute",
                    top: "10px",
                    left: "10px",
                    background: "rgba(255, 255, 255, 0.92)",
                    backdropFilter: "blur(6px)",
                    padding: "3px 8px",
                    borderRadius: "50px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#eab308"
                  }}>
                    <FaStar />
                    <span style={{ color: "#1f2937" }}>5.0 Rating</span>
                  </div>
                  {/* Floating Duration Badge */}
                  <div style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    background: "linear-gradient(135deg, #0d9dff, #0055cc)",
                    padding: "3px 10px",
                    borderRadius: "50px",
                    color: "#ffffff",
                    fontSize: "11px",
                    fontWeight: 700,
                    boxShadow: "0 4px 10px rgba(0, 119, 216, 0.25)",
                  }}>
                    {dest.duration.toUpperCase()}
                  </div>
                </div>

                {/* Content block */}
                <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  {/* Title & Price Header Row */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                    <div>
                      <h3 style={{ fontSize: "20px", fontWeight: 800, color: "#111827", lineHeight: 1.2 }}>
                        {dest.country}
                      </h3>
                      <span style={{
                        fontSize: "10.5px",
                        fontWeight: 600,
                        color: "#ef4444",
                        background: "#fef2f2",
                        border: "1px solid #fee2e2",
                        padding: "1px 7px",
                        borderRadius: "50px",
                        display: "inline-block",
                        marginTop: "3px",
                      }}>
                        {dest.flight}
                      </span>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "22px", fontWeight: 850, color: "#0077d8", lineHeight: 1 }}>
                        ₹{dest.price}
                      </div>
                      <div style={{ fontSize: "11px", color: "#6b7280", fontWeight: 500, marginTop: "2px" }}>
                        {dest.priceUnit}
                      </div>
                    </div>
                  </div>

                  {/* Inclusions 2-column compact grid */}
                  <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: "12px", marginBottom: "16px", flexGrow: 1 }}>
                    <h4 style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>
                      What's Included:
                    </h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 8px" }}>
                      {dest.inclusions.map((inclusion) => (
                        <div key={inclusion} style={{ display: "flex", alignItems: "center", fontSize: "12px", color: "#374151", fontWeight: 500, minWidth: 0 }}>
                          {INCLUSION_ICONS[inclusion] || "✅"}
                          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{inclusion}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Call-to-actions */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
                    {/* Book Now Button with WhatsApp icon */}
                    <button
                      onClick={() => openModal(dest.country)}
                      className="book-now-btn"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        width: "100%",
                        padding: "11px 16px",
                        borderRadius: "50px",
                        background: "linear-gradient(135deg, #0d9dff, #0055cc)",
                        color: "#fff",
                        fontSize: "13px",
                        fontWeight: 700,
                        border: "none",
                        cursor: "pointer",
                        boxShadow: "0 4px 12px rgba(0, 119, 216, 0.22)",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <FaWhatsapp size={15} /> Book Now →
                    </button>
                    {/* Call Now only */}
                    <a
                      href="tel:+919778392081"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
                        padding: "9px 10px",
                        borderRadius: "50px",
                        background: "#f0f9ff",
                        color: "#0284c7",
                        border: "1px solid #bae6fd",
                        fontSize: "12px",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      <FaPhoneAlt size={12} /> Call Now
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CONTACT FORM ── */}
        <section
          id="contact"
          style={{
            padding: "80px 20px 100px",
            background: "linear-gradient(135deg, #f0f9ff 0%, #ffffff 50%, #e0f2fe 100%)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative circles */}
          <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,119,216,0.06) 0%, transparent 70%)", top: "-150px", right: "-100px", pointerEvents: "none" }} />
          <div style={{ position: "absolute", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(56,189,248,0.04) 0%, transparent 70%)", bottom: "-80px", left: "-60px", pointerEvents: "none" }} />

          <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "60px", alignItems: "center", position: "relative", zIndex: 1 }}>

            {/* Left: CTA text */}
            <motion.div
              variants={FADE_UP}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div style={{
                display: "inline-block",
                background: "rgba(0,119,216,0.08)",
                border: "1px solid rgba(0,119,216,0.2)",
                borderRadius: "50px",
                padding: "6px 18px",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "#0077d8",
                marginBottom: "20px",
              }}>
                Free Consultation
              </div>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#111827", marginBottom: "20px", lineHeight: 1.15 }}>
                Ready to Plan Your<br />
                <span style={{ color: "#0077d8" }}>Dream Trip?</span>
              </h2>
              <p style={{ color: "#4b5563", fontSize: "16px", lineHeight: 1.75, marginBottom: "28px" }}>
                Fill in your details and our travel experts will get back to you within 24 hours with a personalised itinerary — completely free!
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {[
                  "✅ 100% Free Consultation",
                  "✅ Customised Packages",
                  "✅ Best Price Guarantee",
                  "✅ 24/7 Dedicated Support",
                ].map((item) => (
                  <div key={item} style={{ fontSize: "15px", color: "#374151", fontWeight: 500 }}>{item}</div>
                ))}
              </div>

              {/* Contact info */}
              <div style={{ marginTop: "36px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <a href="tel:+919778392081" style={{ color: "#0077d8", textDecoration: "none", fontSize: "16px", fontWeight: 600 }}>
                  📞 +91 97783 92081
                </a>
                <a href="mailto:plan@bestours.in" style={{ color: "#0077d8", textDecoration: "none", fontSize: "16px", fontWeight: 600 }}>
                  ✉️ plan@bestours.in
                </a>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              variants={FADE_UP}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -4, boxShadow: "0 20px 45px rgba(0, 80, 200, 0.12)" }}
              transition={{ duration: 0.3 }}
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "28px",
                padding: "40px 36px",
                boxShadow: "0 15px 35px rgba(0, 80, 200, 0.08)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <div style={{ background: "linear-gradient(135deg, #25D366, #1DA851)", borderRadius: "10px", padding: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <FaWhatsapp size={18} color="#fff" />
                </div>
                <h3 style={{ fontSize: "22px", fontWeight: 700, color: "#111827", margin: 0 }}>Get a Free Quote</h3>
              </div>
              <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "28px" }}>Fill in your details and we'll reply on WhatsApp!</p>
              <InquiryForm />
            </motion.div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ padding: "28px 20px", background: "#f8fafc", textAlign: "center" }}>
          <img src="/logo.png" alt="Bestours" style={{ height: "36px", marginBottom: "12px", opacity: 0.9 }} />
          <p style={{ color: "#6b7280", fontSize: "13px" }}>
            © {new Date().getFullYear()} Bestours. All rights reserved. | Travel With The Best
          </p>
        </footer>

        {/* Floating Contact Buttons */}
        <div
          style={{
            position: "fixed",
            bottom: "30px",
            right: "30px",
            zIndex: 10000,
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {/* Call Floating Button */}
          <a
            href="tel:+919778392081"
            style={{
              background: "linear-gradient(135deg, #0d9dff, #0077d8)",
              color: "#fff",
              borderRadius: "50%",
              width: "54px",
              height: "54px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 20px rgba(0, 119, 216, 0.3)",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            className="book-now-btn"
          >
            <FaPhoneAlt size={20} />
          </a>

          {/* WhatsApp Floating Button */}
          <a
            href="https://wa.me/919778392081"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "linear-gradient(135deg, #25D366, #1DA851)",
              color: "#fff",
              borderRadius: "50%",
              width: "54px",
              height: "54px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 20px rgba(29, 168, 81, 0.3)",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            className="book-now-btn"
          >
            <FaWhatsapp size={24} />
          </a>
        </div>
      </div>
    </>
  );
}
