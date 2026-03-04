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
                                <div className="flex justify-start pt-2">
                                    <p className="text-lg md:text-xl text-blue-600 font-bold italic">
                                        "Special packages for parents"
                                    </p>
                                </div>
                            </motion.div>

                            <p className="text-base md:text-xl text-gray-700 leading-relaxed mb-10 max-w-2xl font-medium text-left z-10 relative">
                                At Bestours, we believe dreams don't retire. This specially designed travel category is created for senior parents — planned with comfort, safety, dignity, and complete care.
                            </p>

                            <div className="flex justify-center lg:justify-start">
                                <button
                                    onClick={() => setIsOpen(true)}
                                    className="bg-indigo-600 text-white font-black px-12 py-5 rounded-2xl shadow-[0_20px_40px_rgba(79,70,229,0.3)] hover:bg-indigo-700 transition-all transform hover:-translate-y-1 active:scale-95 text-xl"
                                >
                                    Customize for Parents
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


                            {/* Background Glows */}
                            <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-pink-200/30 rounded-full blur-3xl -z-10 animate-pulse"></div>
                            <div className="absolute -top-10 -left-10 w-64 h-64 bg-teal-100/30 rounded-full blur-3xl -z-10"></div>
                        </div>
                    </div>
                </div>

                {/* Special Packages Section with 3 Image Cards */}
                <section className="py-12 md:py-24 bg-white relative overflow-hidden">
                    <div className="container mx-auto px-6 md:px-20 text-center mb-16">
                        <motion.span
                            initial={{ opacity: 0, letterSpacing: "0.5em" }}
                            whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
                            viewport={{ once: true }}
                            className="text-indigo-600 font-black text-xs tracking-widest uppercase mb-4 inline-block"
                        >
                            Exclusive Offers
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-black text-gray-900 mb-6"
                        >
                            Our Special Parent-Centric Packages
                        </motion.h2>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: 96 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeInOut" }}
                            className="h-1.5 bg-indigo-600 mx-auto rounded-full"
                        ></motion.div>
                    </div>

                    <div className="container mx-auto px-6 md:px-20">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {[
                                {
                                    title: "Peaceful Retreats",
                                    desc: "Focus on nature, fresh air, and absolute relaxation in serene landscapes.",
                                    img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop"
                                },
                                {
                                    title: "Spiritual Journeys",
                                    desc: "Dignified and comfortable pilgrimage tours with 24/7 on-ground assistance.",
                                    img: "https://images.unsplash.com/photo-1544911845-1f34a3eb46b1?q=80&w=800&auto=format&fit=crop"
                                },
                                {
                                    title: "Wellness & Health",
                                    desc: "Ayurvedic retreats and health-focused vacations with medical peace of mind.",
                                    img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop"
                                }
                            ].map((pkg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9, y: 40 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, delay: i * 0.2, ease: "easeOut" }}
                                    className="group rounded-[2rem] overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all border border-gray-100"
                                >
                                    <div className="h-64 relative overflow-hidden bg-gray-100">
                                        <Image
                                            src={pkg.img}
                                            alt={pkg.title}
                                            fill
                                            className="object-cover transform group-hover:scale-110 transition-transform duration-1000"
                                            unoptimized={true}
                                        />
                                        <div className="absolute inset-0 bg-indigo-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                                        <div className="absolute bottom-4 left-4">
                                            <span className="bg-white/90 backdrop-blur-sm text-indigo-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">Premium</span>
                                        </div>
                                    </div>
                                    <div className="p-8">
                                        <h3 className="text-xl font-black text-gray-900 mb-4 line-clamp-1">{pkg.title}</h3>
                                        <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-2">{pkg.desc}</p>
                                        <button
                                            onClick={() => setIsOpen(true)}
                                            className="w-full py-4 bg-indigo-50 text-indigo-600 rounded-xl font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300"
                                        >
                                            Inquire Details <FaChevronRight className="text-[10px]" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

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
                                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">Comfort. Safety. Dignity.</h2>
                                <p className="text-gray-600 leading-relaxed text-base md:text-xl mb-8">
                                    Now, children can gift their parents a vacation without worry. We take care of everything. This is not a normal tour package; it is a fully assisted, comfort-first, safety-prioritized travel experience.
                                </p>

                                <div className="space-y-6">
                                    {[
                                        { title: "Who Is This For?", items: ["Senior citizens (55+ years)", "Parents traveling alone", "Elderly couples", "Families wanting assisted travel"] },
                                    ].map((sec, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.3 }}
                                            className="bg-indigo-50/50 p-8 rounded-[2rem] border border-indigo-100/50"
                                        >
                                            <h4 className="font-bold text-indigo-900 mb-4 uppercase tracking-wider text-sm">{sec.title}</h4>
                                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {sec.items.map((item, i) => (
                                                    <li key={i} className="flex items-center text-gray-700 font-medium text-sm md:text-base">
                                                        <FaShieldAlt className="text-indigo-400 mr-3 shrink-0" /> {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </motion.div>
                                    ))}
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
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-indigo-100/50 rounded-full blur-3xl -z-10 animate-pulse"></div>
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
                            Complete Care Assistance
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-gray-500 max-w-2xl mx-auto"
                        >
                            We've thought of every detail so your parents can enjoy their journey with complete peace of mind.
                        </motion.p>
                    </div>

                    <div className="container mx-auto px-6 md:px-20">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <ServiceCard index={0} icon={<FaPlane />} title="Flight Assistance" description="Priority seat selection, wheelchair assistance if required, and dedicated airport support for a stress-free start." />
                            <ServiceCard index={1} icon={<FaCar />} title="Comfortable Transport" description="Pace-out travel with premium, spacious vehicles. Short drive durations to ensure no physical strain." />
                            <ServiceCard index={2} icon={<FaUserMd />} title="Medical Peace of Mind" description="On-call medical assistance, location of nearest hospitals pre-mapped, and regular health check-in calls." />
                            <ServiceCard index={3} icon={<FaSuitcaseRolling />} title="Dedicated Concierge" description="A personal travel assistant available 24/7 to handle luggage, check-ins, and local coordination." />
                            <ServiceCard index={4} icon={<FaPhoneAlt />} title="Daughter/Son Connect" description="Daily updates, photos, and live location sharing with children to keep you connected with their joy." />
                            <ServiceCard index={5} icon={<FaInfinity />} title="Dignity & Respect" description="Guides trained to assist elderly travelers with patience and cultural sensitivity." />
                        </div>
                    </div>
                </section>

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
                                    className="p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all group cursor-pointer"
                                >
                                    <FaHeart className="text-indigo-200 mb-4 mx-auto group-hover:text-indigo-500 group-hover:scale-125 transition-all duration-300" />
                                    <p className="text-sm font-bold text-gray-700 group-hover:text-indigo-700 transition-colors">{d}</p>
                                </motion.div>
                            ))}
                        </div>


                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            style={{ borderRadius: '15px' }}
                            className="max-w-5xl mx-auto bg-gradient-to-br from-blue-600 via-indigo-600 to-indigo-800 p-10 md:p-16 text-white shadow-2xl relative overflow-hidden group"
                        >
                            {/* Decorative circles */}
                            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-bl-full transform group-hover:translate-x-10 group-hover:-translate-y-10 transition-transform duration-1000"></div>
                            <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-tr-full transform group-hover:-translate-x-10 group-hover:translate-y-10 transition-transform duration-1000"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>

                            <h3 className="text-3xl md:text-5xl font-black mb-6 leading-tight relative z-10">Gift a Dream to Your Parents</h3>
                            <p className="text-indigo-100 font-semibold text-xl md:text-2xl tracking-wide mb-4 relative z-10">Bestours – Travel with the Best.</p>
                            <p className="text-indigo-50 text-base md:text-lg mb-10 max-w-xl mx-auto relative z-10 opacity-90">
                                Plan their next vacation with the experts in senior travel. Custom itineraries, complete assistance, and pure joy — crafted just for them.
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
