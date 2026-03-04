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
import { FeaturedCollections } from "../components/FeaturedCollections";
import card3 from "../components/Layout/card3.png";
import {
  DOMESTIC_PACKAGES,
  INTERNATIONAL_PACKAGES,
} from "../components/constants";
import { APIProvider } from "../api/APIProvider";
import ContactModal from "../components/ContactModal";
export const DEFAULT_SEO = {
  title: "Best Tours & Travel Experiences | Bestours",
  description:
    "Discover the best tours, holiday packages, and unforgettable travel experiences with Apsyadira. Explore top destinations with expert guides.",
  canonical: "https://www.bestours.in/",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.bestours.in/",
    siteName: "Bestours",
    title: "Best Tours & Travel Experiences | Bestours",
    description:
      "Book the best tours and travel experiences worldwide. Handpicked destinations, trusted guides, and unforgettable journeys.",
    images: [
      {
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHaafJv6ohPf-jAzQgn4EsEc0Gn-rmG7CEOw&s",
        width: 1200,
        height: 630,
        alt: "Best Tours & Travel Experiences - Bestours",
      },
    ],
  },

  additionalMetaTags: [
    {
      name: "keywords",
      content:
        "best tours, travel packages, holiday tours, travel experiences, guided tours, adventure travel",
    },
    {
      name: "author",
      content: "Bestours",
    },
  ],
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
          // title="Tropical Paradise"
          />
          <Destination
            packageName={"INTERNATIONAL PACKAGES"}
            data={INTERNATIONAL_PACKAGES}
          />
          <Destination
            packageName={"DOMESTIC PACKAGES"}
            data={DOMESTIC_PACKAGES}
          />
          <FeaturedCollections />

          <div className="flex justify-center mt-10" id="target-section">
            {/* <button className="text-white text-base font-medium bg-gradient-to-r from-blue-500 to-purple-500 hover:from-ourple-500 hover:to-blue-500 py-3 px-20 w-full sm:w-auto rounded-full transition-all duration-300 mt-10">
              More Destination
            </button> */}
          </div>
        </div>

        <div className="px-5 md:px-20 py-10">
          <div className="container mx-auto text-center w-full lg:w-2/5">
            <h4 className="text-3xl font-semibold">
              What travellers say about us
            </h4>
            <p className="mt-8 leading-relaxed font-semibold text-gray-700 ">
              We had a perfectly organised and seamless experience with Bestours
              everything was planned to perfection, every request was patiently
              handled, and the team ensured a smooth, comfortable, and truly
              hassle-free family vacation
            </p>
          </div>
          <PeopleReview />
        </div>

        <div className="py-20">
          <div className="flex flex-col lg:flex-row justify-between">
            <div className="w-full lg:w-5/12 px-5 lg:px-20 ">
              <h4 className="text-4xl font-bold">
                Protect your travel package with Bestours travel insurance
              </h4>
              <p className="leading-relaxed mt-5">
                Travel Insurance protects your trip from unexpected problems
                like cancellations, medical needs, or lost bags. It gives you
                simple and reliable support whenever something goes wrong. With
                Bestours, you can travel peacefully knowing you are always
                covered.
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
        {/* <div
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
        </div> */}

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
          href="https://wa.me/919778392081" // Replace with your WhatsApp number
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
      <ContactModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
}
