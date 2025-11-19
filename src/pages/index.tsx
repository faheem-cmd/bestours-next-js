"use client";

import { useState } from "react";
import { NextSeo } from "next-seo";
import { motion, AnimatePresence } from "framer-motion";
import { FaComments, FaWhatsapp } from "react-icons/fa";

import { MainLayout } from "../components/Layout/MainLayout";
import { MainHero } from "../components/MainHero";
import { Destination } from "../components/Destination";
import { PeopleReview } from "../components/Review";
import { Banner } from "../components/Banner";
import { Footer } from "../components/Footer";
import HeroSection from "../components/HeroSection";
import TourismCard from "../components/TourismCard";
import card3 from "../components/Layout/card3.png";
import {
  DOMESTIC_PACKAGES,
  INTERNATIONAL_PACKAGES,
} from "../components/constants";
import { APIProvider } from "../api/APIProvider";

const DEFAULT_SEO = {
  title: "Travel Site (Apsyadira)",
  description: "Example travel web built with NextJS and Tailwindcss",
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: "https://apsyadira.com",
    title: "Travel Site (Apsyadira)",
    description: "Example travel web built with NextJS and Tailwindcss",
    image:
      "https://prismic-io.s3.amazonaws.com/gary-blog%2F3297f290-a885-4cc6-9b19-3235e3026646_default.jpg",
    site_name: "apsyadira.com",
    imageWidth: 1200,
    imageHeight: 1200,
  },
  twitter: {
    handle: "@garmeeh",
    cardType: "summary_large_image",
  },
};

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = () => {
    requestAnimationFrame(() => {
      const section = document.getElementById("target-section");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    });
  };

  return (
    <>
      {/* SEO */}
      <NextSeo
        title="Bestours"
        description="Travel with best"
        openGraph={DEFAULT_SEO}
        additionalMetaTags={[
          { property: "dc:creator", content: "Bestours" },
          { name: "Bestours", content: "Bestours" },
        ]}
      />

      {/* PAGE CONTENT */}
      <MainLayout>
        <MainHero />

        <div className="px-5 md:px-20 py-10">
          <h4 className="text-3xl font-semibold">
            Personalized Travel Experiences
          </h4>
          <p className="mt-8 w-full md:w-2/4 leading-relaxed font-semibold text-gray-700">
            Bestours Travel Company crafts amazing travel experiences tailored
            to your interests, whether you're seeking adventure, relaxation, or
            luxury. Our expert team designs personalized trips with connections
            worldwide, ensuring a smooth and enjoyable journey while supporting
            eco-friendly travel. With easy-to-use technology and great prices,
            you'll get the most out of your travel plans.
          </p>
          <HeroSection />
          <TourismCard
            title="Tropical Paradise"
            description="Escape to turquoise waters and golden sands with this luxury getaway."
            imageUrl="https://images.unsplash.com/photo-1520520731457-9283dd14aa66?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
            buttonText="Book Now"
          />
          <Destination
            packageName={"INTERNATIONAL PACKAGES"}
            data={INTERNATIONAL_PACKAGES}
          />
          <Destination
            packageName={"DOMESTIC PACKAGES"}
            data={DOMESTIC_PACKAGES}
          />

          <div className="flex justify-center mt-10" id="target-section">
            <button className="text-white text-base font-medium bg-gradient-to-r from-blue-500 to-purple-500 hover:from-ourple-500 hover:to-blue-500 py-3 px-20 w-full sm:w-auto rounded-full transition-all duration-300 mt-10">
              More Destination
            </button>
          </div>
        </div>

        <div className="px-5 md:px-20 py-10">
          <div className="container mx-auto text-center w-full lg:w-2/5">
            <h4 className="text-3xl font-semibold">
              What travellers say about us
            </h4>
            <p className="mt-8 leading-relaxed font-semibold text-gray-700 ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam.
            </p>
          </div>
          <PeopleReview />
        </div>

        <div className="py-20">
          <div className="flex flex-col lg:flex-row justify-between">
            <div className="w-full lg:w-5/12 px-5 lg:px-20 ">
              <h4 className="text-4xl font-bold">
                Protect yourself and your family’s future
              </h4>
              <p className="leading-relaxed mt-5">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptates expedita, quibusdam, consequuntur doloribus est, vel
                autem accusamus aut aperiam sed illo consectetur odit impedit
                distinctio! Laborum vitae itaque quo molestias.
              </p>
              <button
                className="rounded-full px-5 py-3 shadow-md mt-10 text-white w-2/4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-blue-500 transition-all"
                onClick={() => setIsOpen(true)}
              >
                Contact Us
              </button>
            </div>
            <div className="w-full lg:w-7/12">
              <Banner />
            </div>
          </div>
        </div>

        <Footer />
      </MainLayout>

      {/* ===== Contact Modal ===== */}
      {/* <motion.div
        className="fixed inset-0 bg-black/40 z-[9998]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsOpen(false)}
      >
        <button className="bg-blue-400 rounded-full px-5 py-3 shadow-md mt-10 text-white w-2/4">
          Contact Us
        </button>
      </motion.div> */}
      <div
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          zIndex: 11000,
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          pointerEvents: "auto", // ✅ ensure clickable
        }}
      >
        <div
          style={{
            background: "linear-gradient(to right, white, #fff)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "54px",
            height: "54px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
            cursor: "pointer",
            textDecoration: "none",
          }}
        >
          <img
            src={card3.src}
            alt="Card"
            className="object-contain"
            style={{ width: 34, height: 34 }}
            onClick={scrollToSection}
          />
        </div>

        {/* Chat Icon */}
        <button
          onClick={() => setIsOpen(true)}
          style={{
            background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "54px",
            height: "54px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
            cursor: "pointer",
          }}
        >
          <FaComments size={24} />
        </button>

        {/* WhatsApp Icon */}
        <a
          href="https://wa.me/1234567890" // Replace with your WhatsApp number
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "linear-gradient(to right, #25D366, #1DA851)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "54px",
            height: "54px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
            cursor: "pointer",
            textDecoration: "none",
          }}
        >
          <FaWhatsapp size={24} />
        </a>
      </div>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.4)",
                backdropFilter: "blur(4px)",
                zIndex: 9998,
                pointerEvents: "auto", // ✅ ensure clickable
              }}
            />

            {/* Modal */}
            <motion.div
              initial={{ x: 300, opacity: 0, scale: 0.95 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: 300, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 130 }}
              style={{
                position: "fixed",
                top: "80px",
                right: "20px",
                width: "320px",
                maxWidth: "90vw",
                background: "rgba(255,255,255,0.98)",
                borderRadius: "24px",
                padding: "24px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                zIndex: 10000,
                border: "1px solid rgba(200,200,200,0.2)",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                pointerEvents: "auto", // ✅ ensure clickable
              }}
            >
              {/* Header */}
              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  marginBottom: "12px",
                  textAlign: "center",
                  color: "#1e293b",
                }}
              >
                Plan Your Trip
              </h3>

              <p
                style={{
                  fontSize: "14px",
                  color: "#475569",
                  textAlign: "center",
                  marginBottom: "12px",
                }}
              >
                Fill out the form below and our travel experts will get back to
                you shortly.
              </p>

              {/* Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Message Sent!");
                  setIsOpen(false);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  style={{
                    padding: "12px",
                    borderRadius: "12px",
                    border: "1px solid #ccc",
                    outline: "none",
                    fontSize: "14px",
                  }}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  style={{
                    padding: "12px",
                    borderRadius: "12px",
                    border: "1px solid #ccc",
                    outline: "none",
                    fontSize: "14px",
                  }}
                />
                <textarea
                  rows={3}
                  placeholder="Tell us about your travel plans"
                  required
                  style={{
                    padding: "12px",
                    borderRadius: "12px",
                    border: "1px solid #ccc",
                    outline: "none",
                    fontSize: "14px",
                    resize: "none",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    borderRadius: "9999px",
                    padding: "12px",
                    background: "linear-gradient(to right, #8b5cf6, #3b82f6)",
                    color: "#fff",
                    fontWeight: 600,
                    cursor: "pointer",
                    border: "none",
                    transition: "all 0.3s",
                    fontSize: "15px",
                    boxShadow: "0 4px 12px rgba(139,92,246,0.4)",
                  }}
                >
                  Send Inquiry
                </button>
              </form>

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  fontSize: "20px",
                  color: "#64748b",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>

              {/* Footer Quote */}
              <p
                style={{
                  fontSize: "12px",
                  fontStyle: "italic",
                  textAlign: "center",
                  color: "#64748b",
                }}
              >
                "Adventure awaits – let's make it unforgettable!"
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
