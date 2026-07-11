"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { NextSeo } from "next-seo";

import cardFront from "../components/Layout/card12.jpg";
import cardBack from "../components/Layout/card23.jpg";
import { MainLayout } from "../components/Layout/MainLayout";

export default function BestaroAppleSection() {
  const keyBenefits = [
    {
      title: "Up to 20% Discounts on Future Trips",
      points: [
        "Enjoy up to 20% off on future Bestours bookings.",
        "Save more while you explore more — every trip increases benefits.",
      ],
    },
    {
      title: "Free Staycations for Selected Members",
      points: [
        "Exclusive annual staycation offers for 5 Bestaro members.",
        "Luxury hotel or resort experience as a special reward.",
      ],
    },
    {
      title: "Refer and Earn Rewards",
      points: [
        "Each successful referral increases your Bestaro trip count.",
        "More referrals = higher discount percentage.",
        "Earn rewards to use for upcoming travel bookings.",
      ],
    },
    {
      title: "Guaranteed Cashback on Flight Bookings",
      points: [
        "Book flights via Bestours & receive guaranteed cashback.",
        "Cashback directly credited to your Bestaro account.",
      ],
    },
  ];

  const otherBenefits = [
    {
      title: "Free Hotel Upgradations",
      points: ["Surprise room upgrades at selected hotels during trips."],
    },
    {
      title: "Free Travel Insurance Add-ons",
      points: [
        "Complimentary insurance benefits for Bestaro members for added peace of mind.",
      ],
    },
  ];

  const termsConditions = [
    "Membership activates after your first confirmed Bestours booking.",
    "Referral rewards depend on your friend’s package cost & successful trip completion.",
    "Offers vary based on eligibility & ongoing campaigns.",
    "To retain active benefits, use the Bestaro card at least once every 2 years.",
  ];

  return (
    <>
      <NextSeo
        title="Travel Once & Get Lifelong Benefits | Bestours Travel"
        description="Travel with Bestours and enjoy customized tour packages in Kerala. Travel once and get lifelong benefits with Bestaro Travel Card and expert support."
      />
      <MainLayout>
        <section className="w-full bg-white py-24 px-6 flex justify-center overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="max-w-7xl w-full flex flex-col gap-20"
          >
            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, type: "spring" }}
              className="text-2xl md:text-4xl font-extrabold italic text-black-500 text-center leading-snug drop-shadow-sm"
            >
              Bestaro Card — Helping You Invest in Future <br /> Travel Plans
            </motion.h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative">
              {/* Card Glow */}
              <motion.div
                animate={{ opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute lg:left-20 top-32 bg-red-500 w-[300px] h-[300px] blur-[110px] rounded-full opacity-30"
              />

              {/* Cards */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative flex flex-col sm:flex-row lg:flex-col gap-10 items-center justify-center"
              >
                {[cardFront, cardBack].map((card, index) => (
                  <motion.div
                    key={index}
                    initial={{ y: 20 }}
                    animate={{ y: [20, -10, 20] }}
                    transition={{ duration: 3 + index, repeat: Infinity }}
                    whileHover={{ scale: 1.1, rotate: index === 0 ? 3 : -3 }}
                    className={`relative group overflow-hidden z-20 shadow-2xl rounded-3xl w-[100px] md:w-[150px] ${
                      index === 1 ? "mt-4 lg:mt-0" : ""
                    }`}
                  >
                    <Image
                      src={card}
                      alt={`Bestaro Card ${index}`}
                      className="rounded-3xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-70 translate-x-[-150%] group-hover:translate-x-[150%] transition-all duration-700"></div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="flex flex-col gap-12"
              >
                {/* Main Benefits */}
                <div className="space-y-10">
                  {keyBenefits.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.15 }}
                      className="space-y-3"
                    >
                      <h3 className="text-xl md:text-2xl font-bold text-blue-400 flex items-center gap-2">
                        <motion.span
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ repeat: Infinity, duration: 4 }}
                        >
                          ✨
                        </motion.span>
                        {item.title}
                      </h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 text-base md:text-lg">
                        {item.points.map((p, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                          >
                            {p}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Other Benefits */}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-blue-400 mb-3 relative inline-block">
                    Other Benefits
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1 }}
                      className="h-[2px] bg-red-600 absolute left-0 -bottom-1"
                    />
                  </h3>
                  {otherBenefits.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="mb-3 space-y-1"
                    >
                      <p className="font-semibold text-gray-800">{item.title}</p>
                      <ul className="list-disc list-inside text-gray-600 ml-4 text-base md:text-lg">
                        {item.points.map((p, idx2) => (
                          <li key={idx2}>{p}</li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Terms */}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-blue-400 mb-3">
                    Terms & Conditions
                  </h3>
                  <ol className="list-decimal ml-5 text-gray-500 space-y-2 text-sm md:text-base">
                    {termsConditions.map((t, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                      >
                        {t}
                      </motion.li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </MainLayout>
    </>
  );
}
