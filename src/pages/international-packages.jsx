"use client";
import React, { useState } from "react";
import { NextSeo } from "next-seo";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { MainLayout } from "../components/Layout/MainLayout";
import { INTERNATIONAL_PACKAGES } from "../components/constants";
import ContactModal from "../components/ContactModal";
import { usePackageData } from "../store/auth";

export default function InternationalPackagesPage() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { setPackageData } = usePackageData();

  const handleCardClick = (item) => {
    setPackageData(item);
    setTimeout(() => router.push("/detail"), 200);
  };

  return (
    <>
      <NextSeo
        title="Best International Tour Planners in Kochi | Bestours"
        description="Plan your dream vacation with Bestours, the best international tour planners in Kochi. Travel once and enjoy lifelong benefits with Bestaro Travel Card."
      />
      <MainLayout>
        {/* Immersive Hero Section */}
        <div className="relative min-h-[50vh] flex items-center overflow-hidden" style={{ background: "linear-gradient(to bottom right, #e0f2fe, #ffffff, #f0f9ff)" }}>
          <div className="absolute top-0 right-0 w-2/3 h-full -skew-x-12 transform origin-right hidden lg:block" style={{ backgroundColor: "rgba(13, 157, 255, 0.05)" }}></div>

          <div className="container mx-auto px-6 md:px-20 py-16 flex flex-col lg:flex-row items-center gap-12 relative z-10">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full lg:w-3/5 text-center lg:text-left"
            >
              <span className="text-white text-xs md:text-sm font-black px-6 py-3 rounded-full tracking-widest uppercase shadow-md inline-block mb-4" style={{ backgroundColor: "#0077d8" }}>
                Global Destinations
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">
                Explore the World with <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(to right, #0d9dff, #0077d8)", WebkitBackgroundClip: "text", backgroundClip: "text" }}>Bestours</span>
              </h1>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8 max-w-2xl">
                Embark on unforgettable journeys across the globe. From the pristine beaches of Bali and the futuristic skylines of Singapore to the historic streets of Europe, find your next premium adventure.
              </p>
              <div className="flex justify-center lg:justify-start">
                <button
                  onClick={() => setIsOpen(true)}
                  className="text-white font-bold px-10 py-5 rounded-xl shadow-lg hover:opacity-90 transition-all transform hover:-translate-y-0.5 active:scale-95 text-base"
                  style={{ background: "linear-gradient(to right, #0d9dff, #0077d8)" }}
                >
                  Plan Custom Trip
                </button>
              </div>
            </motion.div>

            {/* Visual element / Decorative graphics */}
            <div className="w-full lg:w-2/5 flex justify-center relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden border-4 border-white shadow-2xl relative"
              >
                <img
                  src="https://wallpapercave.com/wp/wp10264186.jpg" // Thailand image URL
                  alt="Explore the World"
                  className="object-cover w-full h-full"
                />
              </motion.div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 rounded-full blur-3xl -z-10 animate-pulse" style={{ backgroundColor: "rgba(13, 157, 255, 0.1)" }}></div>
            </div>
          </div>
        </div>

        {/* Destination Cards Section */}
        <div className="pb-20 px-4 md:px-8 lg:px-16">
          <div className="text-center py-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">International Packages</h2>
            <p className="text-gray-500 mt-3 text-base">Click any destination to explore the full package details</p>
          </div>
          <style>{`
            .pkg-card { transition: transform 0.3s ease, box-shadow 0.3s ease; cursor: pointer; }
            .pkg-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,80,200,0.15); }
            .pkg-card:hover .pkg-img { transform: scale(1.08); }
            .pkg-card:hover .pkg-overlay { opacity: 1; }
            .pkg-card:hover .pkg-explore { opacity: 1; transform: translateY(0); }
          `}</style>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "28px", maxWidth: "1300px", margin: "0 auto" }}>
            {INTERNATIONAL_PACKAGES.map((item, i) => (
              <motion.div
                key={item.country}
                className="pkg-card"
                onClick={() => handleCardClick(item)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
                style={{
                  borderRadius: "18px",
                  overflow: "hidden",
                  background: "#fff",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.09)",
                  border: "1px solid #e8edf5",
                  position: "relative",
                }}
              >
                {/* Image with overlay */}
                <div style={{ height: "210px", overflow: "hidden", position: "relative" }}>
                  <img
                    src={item.image_url}
                    alt={item.country}
                    className="pkg-img"
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.55s ease", display: "block" }}
                  />
                  {/* Permanent gradient so country name is always readable */}
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)" }} />
                  {/* Hover blue tint */}
                  <div className="pkg-overlay" style={{ position: "absolute", inset: 0, background: "rgba(0,90,210,0.18)", opacity: 0, transition: "opacity 0.3s" }} />
                  {/* Country name on image */}
                  <div style={{ position: "absolute", bottom: "14px", left: "16px", right: "16px" }}>
                    <h3 style={{ fontSize: "20px", fontWeight: 800, color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,0.5)", margin: 0 }}>{item.country}</h3>
                  </div>
                </div>

                {/* Content below image */}
                <div style={{ padding: "16px 18px 18px" }}>
                  <p style={{
                    fontSize: "13px",
                    color: "#6b7280",
                    lineHeight: 1.6,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    marginBottom: "14px",
                  }}>
                    {item.description}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "12px", color: "#0077d8", fontWeight: 600, letterSpacing: "0.5px" }}></span>
                    <span
                      className="pkg-explore"
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#fff",
                        background: "linear-gradient(to right, #0d9dff, #0055cc)",
                        padding: "6px 18px",
                        borderRadius: "50px",
                        opacity: 0.85,
                        transform: "translateY(2px)",
                        transition: "opacity 0.3s, transform 0.3s",
                        boxShadow: "0 3px 10px rgba(0,119,216,0.35)",
                        display: "inline-block",
                      }}
                    >
                      Explore →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Custom Customization CTA Banner */}
        <section className="py-16 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto px-6 md:px-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Can't Find Your Dream Destination?</h2>
              <p className="text-gray-600 mb-8 text-base md:text-lg">
                Let our travel specialists design a personalized, custom itinerary just for you. From flights to accommodations and sightseeing, we handle everything.
              </p>
              <button
                onClick={() => setIsOpen(true)}
                className="text-white font-bold px-10 py-5 rounded-full shadow-md hover:opacity-95 transition-all transform hover:-translate-y-0.5"
                style={{ background: "linear-gradient(to right, #0d9dff, #0077d8)" }}
              >
                Request Custom Itinerary
              </button>
            </motion.div>
          </div>
        </section>
      </MainLayout>
      <ContactModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
}
