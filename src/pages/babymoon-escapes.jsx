"use client";

import React, { useState } from "react";
import { MainLayout } from "../components/Layout/MainLayout";
import { Footer } from "../components/Footer";
import { motion } from "framer-motion";
import {
    FaCamera, FaLeaf, FaWineGlass, FaSpa,
    FaHeart, FaChevronRight, FaArrowLeft, FaInfinity
} from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import ContactModal from "../components/ContactModal";

const FeatureCard = ({ icon, title, items, index }) => (
    <motion.div
        initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{
            y: -12,
            scale: 1.02,
            boxShadow: "0 25px 50px -12px rgba(236, 72, 153, 0.15)"
        }}
        className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-lg border border-teal-50 hover:border-pink-200 transition-all h-full text-center relative group cursor-pointer"
    >
        <div className="absolute top-0 right-0 w-24 h-24 bg-pink-50/50 rounded-bl-full -z-10 transition-transform group-hover:scale-150 duration-700"></div>
        <div className="w-16 h-16 md:w-20 md:h-20 bg-pink-50 rounded-full flex items-center justify-center text-pink-500 text-2xl md:text-3xl mb-8 mx-auto shadow-sm group-hover:bg-pink-500 group-hover:text-white transition-colors duration-500">
            {icon}
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">{title}</h3>
        <ul className="space-y-4">
            {items.map((item, idx) => (
                <li key={idx} className="text-gray-600 text-sm md:text-base font-medium flex items-center justify-center">
                    <span className="w-1.5 h-1.5 bg-pink-300 rounded-full mr-3 shrink-0 group-hover:scale-150 transition-transform"></span>
                    {item}
                </li>
            ))}
        </ul>
    </motion.div>
);

export default function BabymoonEscapes() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <MainLayout>
                {/* New Split Hero Section */}
                <div className="relative bg-gradient-to-br from-pink-50 via-white to-teal-50 overflow-hidden min-h-[80vh] flex items-center">
                    {/* Decorative Element */}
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
                                <span className="bg-pink-500 text-white text-[10px] md:text-xs font-black px-5 py-2 rounded-full tracking-widest uppercase shadow-lg">New Romantic Experience</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-8 leading-[1.1]">
                                Babymoon Escapes
                            </h1>

                            <div className="flex flex-col gap-2 mb-8 text-left">
                                <p className="text-xl md:text-2xl text-pink-600 font-bold italic leading-relaxed">
                                    "Celebrate the Journey Before the Journey Begins"
                                </p>
                            </div>

                            <p className="text-base md:text-xl text-gray-700 leading-relaxed mb-10 max-w-2xl font-medium text-left">
                                At Bestours, we believe parenthood deserves a pause — a peaceful, beautiful moment before life changes forever. It's the last trip as two — before becoming three.
                            </p>

                            <div className="flex justify-center lg:justify-start">
                                <button
                                    onClick={() => setIsOpen(true)}
                                    className="bg-pink-500 text-white font-black px-12 py-5 rounded-2xl shadow-[0_20px_40px_rgba(236,72,153,0.3)] hover:bg-pink-600 transition-all transform hover:-translate-y-1 active:scale-95 text-xl"
                                >
                                    Customize Your Babymoon
                                </button>
                            </div>
                        </motion.div>

                        {/* Right Side: Floating Image Cards + Main Image */}
                        <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end items-center py-10">

                            {/* Thumbnail 2 – Bottom Left */}
                            {/* <motion.div
                                animate={{ y: [0, 18, 0], rotate: [12, 16, 12] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute left-[-5%] -bottom-16 z-30 hidden lg:block"
                            >
                                <div className="w-56 h-56 rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl relative">
                                    <Image
                                        src="https://images.unsplash.com/photo-1513279922550-250c2129b13a?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y291cGxlJTIwdHJhdmVsfGVufDB8fDB8fHww"
                                        alt="Expecting Couple Beach"
                                        width={224}
                                        height={224}
                                        className="object-cover w-full h-full"
                                        unoptimized
                                    />
                                </div>
                            </motion.div> */}

                            {/* Thumbnail 4 – Bottom Right */}
                            <motion.div
                                animate={{
                                    y: [0, -15, 0],
                                    rotate: [-2, 2, -2],
                                    scale: [1, 1.02, 1]
                                }}
                                transition={{
                                    duration: 7,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            >
                                <div className="w-72 h-72 rounded-full overflow-hidden border-8 border-white shadow-2xl relative">
                                    <Image
                                        src="/babymoon_escapes.png"
                                        alt="Couple Sunset"
                                        width={288}
                                        height={288}
                                        className="object-cover w-full h-full"
                                        unoptimized
                                    />
                                </div>
                            </motion.div>


                            {/* Background Glows */}
                            <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-pink-200/30 rounded-full blur-3xl -z-10 animate-pulse"></div>
                            <div className="absolute -top-10 -left-10 w-64 h-64 bg-teal-100/30 rounded-full blur-3xl -z-10"></div>
                        </div>
                    </div>
                </div>

                {/* Intro Section */}
                <section className="pt-4 pb-12 md:py-24 bg-white">
                    <div className="container mx-auto px-6 md:px-20">
                        <div className="flex flex-col lg:flex-row gap-4 lg:gap-24 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="lg:w-1/2 text-center lg:text-left"
                            >
                                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">Relax. Romance. Reconnect.</h2>
                                <p className="text-gray-600 leading-relaxed text-base md:text-xl mb-10">
                                    A Babymoon is not just a holiday; it’s a celebration of you as a couple. We plan every detail with absolute care, ensuring your comfort and safety so you can focus on making memories.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {[
                                        "Safe & Calm Travel Planning",
                                        "Gentle Sightseeing Itineraries",
                                        "Maternity Photoshoots (Optional)",
                                        "Comfort-First Stays & Meals"
                                    ].map((item, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.1 * idx }}
                                            className="flex items-center p-5 bg-pink-50/50 rounded-2xl border border-pink-100 group hover:bg-pink-50 transition-colors cursor-default"
                                        >
                                            <FaHeart className="text-pink-400 mr-4 group-hover:scale-125 group-hover:text-pink-600 transition-all" />
                                            <span className="text-gray-800 font-bold text-sm md:text-base">{item}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="lg:w-1/2 relative"
                            >
                                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group">
                                    <Image src="/babymoon_escapes.png" alt="Couple" width={600} height={800} className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-pink-100/50 rounded-full blur-3xl -z-10 animate-pulse"></div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Feature Grids */}
                <section className="py-12 md:py-24 bg-teal-50/50 relative overflow-hidden">
                    <div className="container mx-auto px-6 md:px-20 text-center mb-16 relative z-10">
                        <motion.span
                            initial={{ opacity: 0, letterSpacing: "0.5em" }}
                            whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
                            viewport={{ once: true }}
                            className="text-pink-600 font-bold text-sm tracking-widest uppercase mb-4 inline-block"
                        >
                            The Babymoon Experience
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold text-gray-900 mb-6"
                        >
                            Specially Curated for You
                        </motion.h2>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: 64 }}
                            viewport={{ once: true }}
                            className="h-1 bg-pink-500 mx-auto rounded-full mb-6"
                        ></motion.div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base"
                        >
                            We prioritize your health, comfort, and peace of mind during this special phase of life.
                        </motion.p>
                    </div>

                    <div className="container mx-auto px-6 md:px-20 relative z-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            <FeatureCard
                                index={0}
                                icon={<FaSpa />}
                                title="Relaxation Focus"
                                items={["Luxury spa retreats", "Yoga & meditation", "Slow-paced mornings", "No-rush itineraries"]}
                            />
                            <FeatureCard
                                index={1}
                                icon={<FaCamera />}
                                title="Capture Memories"
                                items={["Professional photoshoot", "Scenic locations", "Memory album", "Couple portraits"]}
                            />
                            <FeatureCard
                                index={2}
                                icon={<FaWineGlass />}
                                title="Romantic Dining"
                                items={["Candlelight dinners", "Healthy pregnancy menu", "Private terrace setups", "Custom celebration cakes"]}
                            />
                            <FeatureCard
                                index={3}
                                icon={<FaLeaf />}
                                title="Nature & Peace"
                                items={["Secluded beaches", "Lush greenery stays", "Clean air destinations", "Quiet environments"]}
                            />
                        </div>
                    </div>
                </section>

                {/* Destinations & Call to Action */}
                <section className="py-24 bg-white relative overflow-hidden">
                    <div className="container mx-auto px-6 md:px-20 text-center">
                        <motion.h2
                            initial={{ opacity: 0, tracking: "0.5rem" }}
                            whileInView={{ opacity: 1, tracking: "0.2rem" }}
                            viewport={{ once: true }}
                            className="text-4xl font-bold text-gray-900 mb-16 uppercase"
                        >
                            Ideal Destinations
                        </motion.h2>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-20">
                            {[
                                "Calm Beach Resorts",
                                "Hill Station Retreats",
                                "Luxury Staycations",
                                "Scenic International Short-haul",
                                "Private Villa Experiences"
                            ].map((d, i) => (
                                <motion.div
                                    key={d}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -8, scale: 1.05 }}
                                    className="p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:border-pink-200 hover:bg-pink-50/30 transition-all group cursor-pointer"
                                >
                                    <FaHeart className="text-pink-200 mb-4 mx-auto group-hover:text-pink-400 group-hover:scale-125 transition-all duration-300" />
                                    <p className="text-sm font-bold text-gray-700 group-hover:text-pink-700 transition-colors">{d}</p>
                                </motion.div>
                            ))}
                        </div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            style={{ borderRadius: '15px' }}
                            className="max-w-5xl mx-auto bg-gradient-to-br from-pink-600 via-pink-500 to-rose-600 p-10 md:p-16 rounded-[3rem] md:rounded-[4rem] text-white shadow-2xl relative overflow-hidden group"
                        >
                            {/* Decorative circles */}
                            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-bl-full transform group-hover:translate-x-10 group-hover:-translate-y-10 transition-transform duration-1000"></div>
                            <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-tr-full transform group-hover:-translate-x-10 group-hover:translate-y-10 transition-transform duration-1000"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>

                            <h3 className="text-3xl md:text-5xl font-black mb-6 leading-tight relative z-10">One Last Journey as Two</h3>
                            <p className="text-pink-50 font-semibold text-xl md:text-2xl tracking-wide mb-4 relative z-10">Bestours – Travel with the Best.</p>
                            <p className="text-pink-50 text-base md:text-lg mb-10 max-w-xl mx-auto relative z-10 opacity-90">
                                Let us craft a romantic, restful babymoon experience you'll treasure forever — before your beautiful new chapter begins.
                            </p>
                            <button
                                onClick={() => setIsOpen(true)}
                                className="bg-white text-pink-600 px-12 py-5 rounded-full font-black text-lg md:text-xl shadow-xl hover:shadow-pink-500/50 hover:-translate-y-1 active:scale-95 transition-all relative z-10"
                            >
                                BOOK YOUR ESCAPE TODAY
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
