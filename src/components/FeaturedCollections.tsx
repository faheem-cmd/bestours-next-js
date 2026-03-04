"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const collections = [
    {
        id: "travel-beyond-age",
        title: "Travel Beyond Age",
        subtitle: "Let Age Never Define the Journey",
        description: "At Bestours, we believe dreams don’t retire. A specially designed travel category created for senior parents — planned with comfort, safety, dignity, and complete care.",
        image: "/travel_beyond_age.png",
        link: "/travel-beyond-age"
    },
    {
        id: "babymoon-escapes",
        title: "Babymoon Escapes",
        subtitle: "Celebrate the Journey Before the Journey Begins",
        description: "At Bestours, we believe parenthood deserves a pause — a peaceful, beautiful moment before life changes forever. Specially designed for expecting couples.",
        image: "/babymoon_escapes.png",
        link: "/babymoon-escapes"
    },
];

export const FeaturedCollections = () => {
    const router = useRouter();

    return (
        <section className="py-20 px-5 md:px-20 bg-gray-50/50 overflow-hidden">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">We Introducing</h2>
                    <div className="h-1.5 w-24 bg-indigo-600 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {collections.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: index === 0 ? -100 : 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className="group relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
                            onClick={() => router.push(item.link)}
                        >
                            <div className="flex flex-col md:flex-row h-full">
                                <motion.div
                                    initial={{ scale: 1.15 }}
                                    whileInView={{ scale: 1 }}
                                    transition={{ duration: 1.2, ease: "easeOut" }}
                                    className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden"
                                >
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-indigo-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                                </motion.div>

                                <div className="w-full md:w-3/5 p-8 flex flex-col justify-center">
                                    <motion.span
                                        initial={{ opacity: 0, x: -15 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: (index * 0.15) + 0.3 }}
                                        className="text-indigo-600 font-bold text-sm tracking-widest uppercase mb-2"
                                    >
                                        New Experience
                                    </motion.span>

                                    <motion.h3
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: (index * 0.15) + 0.4 }}
                                        className="text-2xl font-bold text-gray-900 mb-2"
                                    >
                                        {item.title}
                                    </motion.h3>

                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: (index * 0.15) + 0.5 }}
                                        className="text-indigo-600 font-medium text-sm mb-3 leading-relaxed"
                                    >
                                        {item.subtitle}
                                        {item.id === 'travel-beyond-age' && (
                                            <> • <span className="italic font-bold">"Special packages for parents"</span></>
                                        )}
                                    </motion.p>


                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: (index * 0.15) + 0.6 }}
                                        className="text-gray-600 text-sm mb-6 line-clamp-3"
                                    >
                                        {item.description}
                                    </motion.p>

                                    <motion.button
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: (index * 0.15) + 0.7 }}
                                        className="flex items-center text-indigo-600 font-bold text-sm group-hover:gap-3 gap-2 transition-all mt-auto"
                                    >
                                        View Details
                                        <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
