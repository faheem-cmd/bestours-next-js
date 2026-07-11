"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { NextSeo } from "next-seo";
import { useSubmitContactForm } from "../api";
import toast from "react-hot-toast";
import { INTERNATIONAL_PACKAGES, DOMESTIC_PACKAGES } from "../components/constants";

const ALL_DESTINATIONS = [
  ...INTERNATIONAL_PACKAGES.slice(0, 6),
  ...DOMESTIC_PACKAGES.slice(0, 6),
];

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

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) newErrors.email = "Enter a valid email";
    }
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    }
    if (!message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const { mutate: submitForm, isPending } = useSubmitContactForm({
    onSuccess: (data) => {
      if (data?.success) {
        toast.success(data?.msg);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    },
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    submitForm({
      name: name,
      email: email,
      phone: phone,
      message: message,
    });
  };

  const inputStyle = (hasError) => ({
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: hasError ? "1.5px solid #ef4444" : "1.5px solid #d1d5db",
    background: "#ffffff",
    color: "#1f2937",
    fontSize: "15px",
    outline: "none",
  });

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      {/* Name */}
      <div>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle(errors.name)}
        />
        {errors.name && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle(errors.email)}
        />
        {errors.email && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.email}</p>}
      </div>

      {/* Phone */}
      <div>
        <input
          type="tel"
          placeholder="Your Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={inputStyle(errors.phone)}
        />
        {errors.phone && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.phone}</p>}
      </div>

      {/* Message */}
      <div>
        <textarea
          rows={3}
          placeholder="Tell us about your travel plans"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ ...inputStyle(errors.message), resize: "none" }}
        />
        {errors.message && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.message}</p>}
      </div>

      {/* Button */}
      <button
        type="submit"
        style={{
          padding: "15px",
          borderRadius: "50px",
          background: "linear-gradient(135deg, #0d9dff 0%, #0077d8 100%)",
          color: "#ffffff",
          fontWeight: 700,
          fontSize: "16px",
          border: "none",
          cursor: isPending ? "not-allowed" : "pointer",
          boxShadow: "0 6px 20px rgba(0,119,216,0.25)",
          transition: "transform 0.2s",
        }}
        disabled={isPending}
      >
        {isPending ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}



export default function LandingPage() {
  return (
    <>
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
        <section id="destinations" style={{ padding: "80px 20px", background: "#ffffff" }}>
          <motion.div
            variants={FADE_UP}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "52px" }}
          >
            <h2 style={{ fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 800, color: "#111827", marginBottom: "12px" }}>
              Popular <span style={{ color: "#0077d8" }}>Destinations</span>
            </h2>
            <p style={{ color: "#6b7280", fontSize: "16px" }}>Choose from our most loved international & domestic packages.</p>
          </motion.div>

          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
            {ALL_DESTINATIONS.map((dest, i) => (
              <motion.div
                key={dest.country}
                variants={FADE_UP}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.08 }}
                className="dest-card"
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  background: "#ffffff",
                  border: "1px solid #e8edf5",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                <div style={{ height: "200px", overflow: "hidden" }}>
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
                </div>
                <div style={{ padding: "20px" }}>
                  <h3 style={{ fontSize: "19px", fontWeight: 700, color: "#111827", marginBottom: "8px" }}>{dest.country}</h3>
                  <p style={{
                    fontSize: "13px",
                    color: "#6b7280",
                    lineHeight: 1.6,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}>
                    {dest.description}
                  </p>
                  <a
                    href="#contact"
                    className="book-now-btn"
                    style={{
                      display: "inline-block",
                      marginTop: "14px",
                      padding: "8px 22px",
                      borderRadius: "50px",
                      background: "linear-gradient(135deg, #0d9dff, #0055cc)",
                      color: "#fff",
                      fontSize: "13px",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    Book Now →
                  </a>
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
              <h3 style={{ fontSize: "22px", fontWeight: 700, color: "#111827", marginBottom: "8px" }}>Get a Free Quote</h3>
              <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "28px" }}>Our team replies within 24 hours.</p>
              <ContactForm />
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
      </div>
    </>
  );
}
