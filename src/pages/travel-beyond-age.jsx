"use client";

import React, { useState } from "react";
import { MainLayout } from "../components/Layout/MainLayout";
import { Footer } from "../components/Footer";
import { motion } from "framer-motion";
import {
    FaPlane, FaCar, FaUserMd, FaShieldAlt,
    FaSuitcaseRolling, FaPhoneAlt, FaChevronRight, FaArrowLeft, FaInfinity, FaHeart
} from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import ContactModal from "../components/ContactModal";

const ServiceCard = ({ icon, title, description, index }) => (
    <motion.div
        initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{
            y: -12,
            scale: 1.02,
            boxShadow: "0 25px 50px -12px rgba(79, 70, 229, 0.15)"
        }}
        className="bg-white p-8 rounded-3xl shadow-lg border border-indigo-50 hover:border-indigo-200 transition-all h-full relative group cursor-pointer"
    >
        <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/30 rounded-bl-full -z-10 transition-transform group-hover:scale-150 duration-700"></div>
        <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 text-2xl mb-6 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        <div className="mt-6 flex items-center text-indigo-600 font-bold text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Learn More <FaChevronRight className="ml-2 text-[8px]" />
        </div>
    </motion.div>
);

export default function TravelBeyondAge() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <MainLayout>
                {/* Hero Section - Split Layout */}
                <div className="relative bg-gradient-to-br from-indigo-50 via-white to-blue-50 min-h-[90vh] flex items-center">
                    <div className="absolute top-0 right-0 w-2/3 h-full bg-indigo-600/5 -skew-x-12 transform origin-right hidden lg:block"></div>

                    <div className="container mx-auto px-6 md:px-20 pt-16 pb-0 md:py-24 flex flex-col lg:flex-row items-center gap-4 md:gap-20 relative z-10">
                        {/* Left Side: Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="w-full lg:w-1/2 z-10 text-center lg:text-left"
                        >
                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
                                <Link href="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-bold group transition-colors px-4 py-2 bg-white rounded-full shadow-sm border border-indigo-100">
                                    <FaArrowLeft className="mr-2 transform group-hover:-translate-x-1 transition-transform" /> Back to Home
                                </Link>
                                <span className="bg-indigo-600 text-white text-[10px] md:text-xs font-black px-5 py-2 rounded-full tracking-widest uppercase shadow-lg">Specialized Experience</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-8 leading-[1.1]">
                                Travel Beyond Age
                            </h1>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="flex flex-col gap-1 mt-6 mb-8 text-left relative"
                            >
                                <p className="text-xl md:text-2xl text-indigo-600 font-bold italic drop-shadow-sm leading-relaxed">
                                    "Let Age Never Define the Journey"
                                </p>
                            </motion.div>

                            <p className="text-base md:text-xl text-gray-700 leading-relaxed mb-10 max-w-2xl font-medium text-left z-10 relative">
                                At Bestours, we believe dreams don’t retire. <strong>Travel Beyond Age</strong> is a specially designed travel category created for senior parents — planned with comfort, safety, dignity, and complete care.
                            </p>
                            <p className="text-base md:text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl font-medium text-left z-10 relative">
                                Now, children can gift their parents a vacation without worry. We take care of everything.
                            </p>

                            <div className="flex justify-center lg:justify-start">
                                <button
                                    onClick={() => setIsOpen(true)}
                                    className="bg-indigo-600 text-white font-black px-12 py-5 rounded-2xl shadow-[0_20px_40px_rgba(79,70,229,0.3)] hover:bg-indigo-700 transition-all transform hover:-translate-y-1 active:scale-95 text-xl"
                                >
                                    Plan Now
                                </button>
                            </div>
                        </motion.div>


                        {/* Right Side: Floating Image Cards + Main Image */}
                        <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end items-center py-10">

                            {/* Thumbnail 2 – Bottom Left */}
                            <motion.div
                                animate={{ y: [0, 18, 0], rotate: [12, 16, 12] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute left-[-5%] -bottom-16 z-30 hidden lg:block"
                            >
                                <div className="w-56 h-56 rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl relative">
                                    <Image
                                        src="https://plus.unsplash.com/premium_photo-1723809869271-b21c2b287873?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                        alt="Expecting Couple Beach"
                                        width={224}
                                        height={224}
                                        className="object-cover w-full h-full"
                                        unoptimized
                                    />
                                </div>
                            </motion.div>

                            {/* Thumbnail 4 – Bottom Right */}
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
                                <div className="w-72 h-72 rounded-full overflow-hidden border-8 border-white shadow-2xl relative">
                                    <Image
                                        src="/travel_beyond_age.png"
                                        alt="Couple Sunset"
                                        width={288}
                                        height={288}
                                        className="object-cover w-full h-full"
                                        unoptimized
                                    />
                                </div>
                            </motion.div>


                        </div>
                    </div>
                </div>

                {/* Who Is This For Section */}
                <section className="py-12 md:py-24 bg-gray-50 border-y border-gray-100">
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

                                <div className="space-y-6">
                                    {[
                                        "Senior citizens (55+ years)",
                                        "Parents traveling alone",
                                        "Elderly couples",
                                        "First-time international senior travelers",
                                        "Families who want assisted travel for their parents"
                                    ].map((item, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-indigo-50"
                                        >
                                            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                                                <FaShieldAlt />
                                            </div>
                                            <span className="text-gray-700 font-semibold">{item}</span>
                                        </motion.div>
                                    ))}
                                </div>

                                <div style={{ borderRadius: 12 }} className="mt-12 p-8 bg-indigo-600 rounded-[2rem] text-white">
                                    <h3 className="text-2xl font-bold mb-4">What Makes Travel Beyond Age Special?</h3>
                                    <p className="text-indigo-100 text-lg leading-relaxed">
                                        This is not a normal tour package. It is a fully assisted, comfort-first, safety-prioritized travel experience.
                                    </p>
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
                                    <Image src="/travel_beyond_age.png" alt="Happy Parents" width={600} height={800} className="object-cover group-hover:scale-110 transition-transform duration-1000" unoptimized={true} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Complete Care Assistance Grid */}
                <section className="py-12 md:py-24 bg-white">
                    <div className="container mx-auto px-6 md:px-20 text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold text-gray-900 mb-6"
                        >
                            Our Complete Care Assistance Includes
                        </motion.h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            We've thought of every detail so your parents can enjoy their journey with complete peace of mind.
                        </p>
                    </div>

                    <div className="container mx-auto px-6 md:px-20">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: <FaPlane />,
                                    title: "Flight & Airport Assistance",
                                    items: ["Priority seat selection", "Wheelchair assistance (if required)", "Dedicated airport support", "Comfortable layover planning (no long transit stress)"]
                                },
                                {
                                    icon: <FaCar />,
                                    title: "Comfortable Transportation",
                                    items: ["Private or small-group transfers", "Slow-paced sightseeing schedule", "Minimal walking itineraries", "Easy-access vehicles"]
                                },
                                {
                                    icon: <FaSuitcaseRolling />,
                                    title: "Premium & Comfortable Stays",
                                    items: ["Senior-friendly hotels", "Lift access & ground-floor preference", "Near-city center locations", "24/7 reception assistance"]
                                },
                                {
                                    icon: <FaHeart />,
                                    title: "Health-Based Meal Planning",
                                    items: ["Indian meal options (if preferred)", "Low-spice / diabetic-friendly options", "Custom dietary planning", "Hydration and comfort-focused meal timing"]
                                },
                                {
                                    icon: <FaPhoneAlt />,
                                    title: "Personal Guide Assistance",
                                    items: ["Patient, trained local guides", "Clear communication support", "Slow-paced explanations", "Individual care attention"]
                                },
                                {
                                    icon: <FaUserMd />,
                                    title: "Medical & Emergency Support",
                                    items: ["Travel insurance guidance", "Nearby hospital identification", "Emergency response coordination", "24/7 Bestours support team"]
                                }
                            ].map((service, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-white p-8 rounded-3xl shadow-lg border border-indigo-50 hover:border-indigo-200 transition-all h-full group"
                                >
                                    <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 text-2xl mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                                    <ul className="space-y-3">
                                        {service.items.map((item, i) => (
                                            <li key={i} className="text-gray-600 text-sm flex items-start gap-2">
                                                <span className="text-indigo-600 mt-1">•</span> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Our Promise & How It Works */}
                <section className="py-12 md:py-24 bg-indigo-900 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    <div className="container mx-auto px-6 md:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-5xl font-black mb-8">Our Promise to You</h2>
                            <p className="text-xl text-indigo-100 leading-relaxed mb-6">
                                We treat your parents like our own. From departure to return, we monitor the journey and provide real-time assistance when needed.
                            </p>
                            <p className="text-2xl font-bold text-indigo-300">You relax. They explore.</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-5xl font-black mb-8">How It Works</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "Consultation with family",
                                    "Health & comfort assessment",
                                    "Customized itinerary planning",
                                    "Safety checklist preparation",
                                    "Departure support",
                                    "Ongoing travel monitoring",
                                    "Safe return coordination"
                                ].map((step, i) => (
                                    <div key={i} className="flex items-center gap-3 bg-white/10 p-4 rounded-xl border border-white/10">
                                        <span className="w-6 h-6 bg-white text-indigo-900 rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
                                        <span className="text-sm font-medium">{step}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Ideal Destinations Section */}
                <section className="py-12 md:py-24 bg-gray-50">
                    <div className="container mx-auto px-6 md:px-20 text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-black text-gray-900 mb-12 uppercase tracking-tight"
                        >
                            Ideal Destinations
                        </motion.h2>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
                            {[
                                "Relaxing nature destinations",
                                "Spiritual & pilgrimage tours",
                                "Slow-pace European cities",
                                "Scenic Asian retreats",
                                "Luxury cruise vacations"
                            ].map((d, i) => (
                                <motion.div
                                    key={d}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -8, scale: 1.05 }}
                                    className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:border-indigo-200 hover:bg-indigo-50/30 transition-all group cursor-pointer"
                                >
                                    <FaHeart className="text-indigo-200 mb-4 mx-auto group-hover:text-indigo-500 group-hover:scale-125 transition-all duration-300" />
                                    <p className="text-sm font-bold text-gray-700 group-hover:text-indigo-700 transition-colors text-center">{d}</p>
                                </motion.div>
                            ))}
                        </div>
                        <p className="text-gray-500 italic mb-12">(Customizable based on health and comfort needs.)</p>
                    </div>
                </section>

                {/* Why Choose Bestours? */}
                <section className="py-12 md:py-24 bg-white">
                    <div className="container mx-auto px-6 md:px-20">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8">Why Choose Bestours?</h2>
                            <p className="text-xl text-gray-600 mb-12 italic">
                                "Because this is not just travel. It’s gratitude in motion."
                            </p>
                            <p className="text-gray-500 mb-8 font-bold uppercase tracking-widest text-sm">Travel Beyond Age is built on:</p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                {["Care", "Comfort", "Responsibility", "Emotional value"].map((val, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ y: -5 }}
                                        className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100"
                                    >
                                        <h4 className="text-lg font-black text-indigo-900">{val}</h4>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>


                <section className="py-24 bg-white">
                    <div className="container mx-auto px-6 md:px-20">
                        <motion.div
                            style={{ borderRadius: 15 }}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="max-w-5xl mx-auto bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 p-10 md:p-16 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group text-center"
                        >
                            {/* Decorative circles */}
                            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-bl-full transform group-hover:translate-x-10 group-hover:-translate-y-10 transition-transform duration-1000"></div>
                            <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-tr-full transform group-hover:-translate-x-10 group-hover:translate-y-10 transition-transform duration-1000"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>

                            <h3 className="text-3xl md:text-5xl font-black mb-6 leading-tight relative z-10">Gift Them Memories, Not Just a Trip</h3>
                            <p className="text-indigo-100 font-semibold text-xl md:text-2xl tracking-wide mb-4 relative z-10">Bestours – Travel with the Best.</p>
                            <p className="text-indigo-50 text-base md:text-lg mb-10 max-w-xl mx-auto relative z-10 opacity-90">
                                Let them experience the world they once postponed. Let them travel with confidence, dignity, and joy.
                            </p>
                            <button
                                onClick={() => setIsOpen(true)}
                                className="bg-white text-indigo-600 px-12 py-5 rounded-full font-black text-lg md:text-xl shadow-xl hover:shadow-indigo-500/50 hover:-translate-y-1 active:scale-95 transition-all relative z-10"
                            >
                                PLAN THEIR TRIP NOW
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
