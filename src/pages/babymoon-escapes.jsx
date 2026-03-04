"use client";

import React, { useState } from "react";
import { MainLayout } from "../components/Layout/MainLayout";
import { Footer } from "../components/Footer";
import { motion } from "framer-motion";
import {
    FaPlane, FaCar, FaUserMd, FaShieldAlt,
    FaSuitcaseRolling, FaPhoneAlt, FaHeart,
    FaCamera, FaUtensils, FaHospital, FaClipboardCheck, FaArrowLeft
} from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import ContactModal from "../components/ContactModal";

export default function BabymoonEscapes() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <MainLayout>
                {/* Hero Section */}
                <div className="relative bg-gradient-to-br from-pink-50 via-white to-pink-100/30 min-h-[90vh] flex items-center">
                    <div className="absolute top-0 right-0 w-2/3 h-full bg-pink-600/5 -skew-x-12 transform origin-right hidden lg:block"></div>

                    <div className="container mx-auto px-6 md:px-20 pt-16 pb-0 md:py-24 flex flex-col lg:flex-row items-center gap-4 md:gap-20 relative z-10">
                        {/* Left Side: Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="w-full lg:w-1/2 z-10 text-center lg:text-left"
                        >
                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
                                <Link href="/" className="inline-flex items-center text-pink-600 hover:text-pink-800 font-bold group transition-colors px-4 py-2 bg-white rounded-full shadow-sm border border-pink-100">
                                    <FaArrowLeft className="mr-2 transform group-hover:-translate-x-1 transition-transform" /> Back to Home
                                </Link>
                                <span className="bg-pink-600 text-white text-[10px] md:text-xs font-black px-5 py-2 rounded-full tracking-widest uppercase shadow-lg">Specialized Experience</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-8 leading-[1.1]">
                                Babymoon Escapes
                            </h1>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="flex flex-col gap-1 mt-6 mb-8 text-left relative"
                            >
                                <p className="text-xl md:text-2xl text-pink-600 font-bold italic drop-shadow-sm leading-relaxed">
                                    "Celebrate the Journey Before the Journey Begins"
                                </p>
                            </motion.div>

                            <p className="text-base md:text-xl text-gray-700 leading-relaxed mb-6 max-w-2xl font-medium text-left z-10 relative text-justify">
                                At Bestours, we believe parenthood deserves a pause — a peaceful, beautiful moment before life changes forever.
                                <strong>Babymoon Escapes</strong> is a specially designed travel experience for expecting couples, created with comfort, safety, and unforgettable memories in mind.
                            </p>
                            <p className="text-base md:text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl font-medium text-left z-10 relative">
                                This is not just a vacation. It’s the last trip as two — before becoming three.
                            </p>

                            <div className="flex justify-center lg:justify-start">
                                <button
                                    onClick={() => setIsOpen(true)}
                                    className="bg-pink-600 text-white font-black px-12 py-5 rounded-2xl shadow-[0_20px_40px_rgba(236,72,153,0.3)] hover:bg-pink-700 transition-all transform hover:-translate-y-1 active:scale-95 text-xl"
                                >
                                    Plan Now
                                </button>
                            </div>
                        </motion.div>

                        {/* Right Side: Image Content */}
                        <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end items-center py-10">
                            <motion.div
                                animate={{
                                    y: [0, -20, 0],
                                    rotate: [-2, 2, -2]
                                }}
                                transition={{
                                    duration: 6,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            >
                                <div className="w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-white shadow-2xl relative">
                                    <Image
                                        src="/babymoon_escapes.png"
                                        alt="Expecting Couple"
                                        width={400}
                                        height={400}
                                        className="object-cover w-full h-full"
                                        unoptimized
                                    />
                                </div>
                            </motion.div>
                            <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-pink-200/30 rounded-full blur-3xl -z-10 animate-pulse"></div>
                            <div className="absolute -top-10 -left-10 w-64 h-64 bg-teal-100/30 rounded-full blur-3xl -z-10"></div>
                        </div>
                    </div>
                </div>

                {/* Who Is This For Section */}
                <section className="py-12 md:py-24 bg-gray-50 border-y border-gray-100 text-left">
                    <div className="container mx-auto px-6 md:px-20">
                        <div className="flex flex-col lg:flex-row gap-8 lg:gap-24 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="lg:w-1/2"
                            >
                                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">Who Is This For?</h2>
                                <div className="space-y-4">
                                    {[
                                        "Expecting couples (2nd trimester preferred for travel)",
                                        "First-time parents",
                                        "Couples wanting a calm, romantic getaway",
                                        "Families gifting a babymoon experience"
                                    ].map((item, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-pink-50"
                                        >
                                            <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center text-pink-600">
                                                <FaHeart />
                                            </div>
                                            <span className="text-gray-700 font-semibold">{item}</span>
                                        </motion.div>
                                    ))}
                                </div>

                                <div style={{ borderRadius: 8 }} className="mt-12 p-8 bg-pink-600 rounded-[2rem] text-white shadow-xl">
                                    <h3 className="text-2xl font-bold mb-4">What Makes Babymoon Escapes Special?</h3>
                                    <p className="text-pink-100 text-lg mb-4">Every itinerary is planned with:</p>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-pink-50 font-medium">
                                        {[
                                            "Slow-paced schedules",
                                            "Comfort-first arrangements",
                                            "Minimal physical strain",
                                            "Relaxed sightseeing",
                                            "Emotional memory capture"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center gap-2">
                                                <span className="w-2 h-2 bg-white rounded-full"></span> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="lg:w-1/2 relative"
                            >
                                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group">
                                    <Image src="/babymoon_escapes.png" alt="Happy Parents" width={600} height={800} className="object-cover group-hover:scale-110 transition-transform duration-1000" unoptimized={true} />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Complete Care Assistance Includes */}
                <section className="py-12 md:py-24 bg-white text-left">
                    <div className="container mx-auto px-6 md:px-20 text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold text-gray-900 mb-6"
                        >
                            Our Complete Care Assistance Includes
                        </motion.h2>
                        <p className="text-gray-500 max-w-2xl mx-auto italic">
                            We've thought of every detail so you can enjoy your journey with complete peace of mind.
                        </p>
                    </div>

                    <div className="container mx-auto px-6 md:px-20">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: <FaPlane />,
                                    title: "Safe & Smooth Travel Planning",
                                    items: ["Doctor travel guidance checklist", "Comfortable flight timing suggestions", "Preferred seating arrangements", "Minimal transit stress planning"]
                                },
                                {
                                    icon: <FaCar />,
                                    title: "Private Comfortable Transportation",
                                    items: ["Soft suspension vehicles", "Short travel durations per day", "Flexible rest stops", "Personalized pick-up & drop"]
                                },
                                {
                                    icon: <FaSuitcaseRolling />,
                                    title: "Premium & Relaxing Stays",
                                    items: ["Spacious rooms", "Calm surroundings (beach, hill, nature)", "Easy-access hotels (lift / ground floor preference)", "24/7 assistance support"]
                                },
                                {
                                    icon: <FaUserMd />,
                                    title: "Gentle Sightseeing Planning",
                                    items: ["Light activity experiences", "Scenic drives & sunset views", "Cultural experiences without strain", "No rush itineraries"]
                                },
                                {
                                    icon: <FaCamera />,
                                    title: "Professional Memory Capture",
                                    items: ["Maternity couple photoshoot", "Natural outdoor settings", "Edited soft-tone images", "Highlight reel video option"]
                                },
                                {
                                    icon: <FaUtensils />,
                                    title: "Comfort-Based Dining",
                                    items: ["Pregnancy-safe meal recommendations", "Hygiene-focused restaurants", "Flexible dining schedules", "Room dining options if preferred"]
                                }
                            ].map((service, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-white p-8 rounded-3xl shadow-lg border border-pink-50 hover:border-pink-200 transition-all h-full group"
                                >
                                    <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-600 text-2xl mb-6 group-hover:bg-pink-600 group-hover:text-white transition-colors">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                                    <ul className="space-y-2">
                                        {service.items.map((item, i) => (
                                            <li key={i} className="text-gray-600 text-sm flex items-start gap-2">
                                                <span className="text-pink-600 mt-1">•</span> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Safety First Approach */}
                <section className="py-12 md:py-24 bg-pink-900 text-white overflow-hidden relative text-center">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    <div className="container mx-auto px-6 md:px-20 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-5xl font-black mb-8">Safety First Approach</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                                {[
                                    { icon: <FaPhoneAlt />, text: "Emergency contact coordination" },
                                    { icon: <FaHospital />, text: "Nearby hospital identification" },
                                    { icon: <FaShieldAlt />, text: "Travel insurance guidance" },
                                    { icon: <FaUserMd />, text: "Real-time Bestours support" }
                                ].map((step, i) => (
                                    <div key={i} className="flex flex-col items-center gap-3 bg-white/10 p-6 rounded-xl border border-white/10">
                                        <div className="text-3xl text-pink-300">{step.icon}</div>
                                        <span className="text-sm font-medium">{step.text}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-pink-200 font-bold italic">(We always recommend doctor approval before travel.)</p>
                        </motion.div>
                    </div>
                </section>

                {/* Ideal Babymoon Destinations */}
                <section className="py-12 md:py-24 bg-gray-50 text-center">
                    <div className="container mx-auto px-6 md:px-20">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-black text-gray-900 mb-12 uppercase tracking-tight"
                        >
                            Ideal Babymoon Destinations
                        </motion.h2>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
                            {[
                                "Calm beach resorts",
                                "Hill station retreats",
                                "Luxury staycations",
                                "Scenic international short-haul trips",
                                "Private villa experiences"
                            ].map((d, i) => (
                                <motion.div
                                    key={d}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -8, scale: 1.05 }}
                                    className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:border-pink-200 hover:bg-pink-50/30 transition-all group cursor-pointer"
                                >
                                    <FaHeart className="text-pink-200 mb-4 mx-auto group-hover:text-pink-600 group-hover:scale-125 transition-all duration-300" />
                                    <p className="text-sm font-bold text-gray-700 group-hover:text-pink-700 transition-colors text-center">{d}</p>
                                </motion.div>
                            ))}
                        </div>
                        <p className="text-gray-500 italic mb-12">(Customized based on travel stage and comfort level.)</p>
                    </div>
                </section>

                {/* How It Works */}
                <section className="py-12 md:py-24 bg-white text-center">
                    <div className="container mx-auto px-6 md:px-20">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-12">How It Works</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[
                                    "Consultation with couple",
                                    "Health & trimester review",
                                    "Destination comfort evaluation",
                                    "Customized itinerary creation",
                                    "Safety checklist preparation",
                                    "Smooth travel execution",
                                    "Memory delivery (photos & videos)"
                                ].map((step, i) => (
                                    <div key={i} className="flex items-center gap-4 bg-pink-50 p-4 rounded-xl border border-pink-100">
                                        <span className="w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</span>
                                        <span className="text-sm font-bold text-teal-900 text-left">{step}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* One Last Journey as Two CTA */}
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-6 md:px-20">
                        <motion.div
                            style={{ borderRadius: 15 }}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="max-w-5xl mx-auto bg-gradient-to-br from-pink-600 via-pink-500 to-rose-600 p-10 md:p-16 text-white shadow-2xl relative overflow-hidden group text-center"
                        >
                            {/* Decorative circles */}
                            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-bl-full transform group-hover:translate-x-10 group-hover:-translate-y-10 transition-transform duration-1000"></div>
                            <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-tr-full transform group-hover:-translate-x-10 group-hover:translate-y-10 transition-transform duration-1000"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>

                            <h3 className="text-3xl md:text-5xl font-black mb-6 leading-tight relative z-10 uppercase tracking-tight">One Last Journey as Two</h3>
                            <div className="space-y-4 mb-10 relative z-10">
                                <p className="text-pink-50 font-black text-2xl md:text-3xl tracking-wide italic">Slow down. Breathe in. Celebrate love.</p>
                                <p className="text-pink-100 font-semibold text-lg md:text-xl">Bestours – Travel with the Best.</p>
                            </div>
                            <button
                                onClick={() => setIsOpen(true)}
                                className="bg-white text-pink-600 px-12 py-5 rounded-full font-black text-lg md:text-xl shadow-xl hover:shadow-pink-500/50 hover:-translate-y-1 active:scale-95 transition-all relative z-10"
                            >
                                PLAN YOUR BABYMOON NOW
                            </button>
                        </motion.div>
                    </div>
                </section>

                <Footer />
            </MainLayout>
            <ContactModal isOpen={isOpen} setIsOpen={setIsOpen} />
        </>
    );
}
