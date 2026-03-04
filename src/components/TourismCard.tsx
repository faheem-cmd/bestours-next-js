// components/TourismCard.jsx
import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import cardFront from "../components/Layout/card1.jpg";
import cardBack from "../components/Layout/card2.jpg";
import { useRouter } from "next/navigation";

const TourismCard = () => {
  const router = useRouter();
  const title =
    "Bestaro Card – Helping you invest in your future travel plans.";
  const description =
    "At Bestours, we believe travel should reward you long after the trip ends. That’s why we created Bestaro, a unique travel membership that brings you exclusive privileges, loyalty rewards, and savings every time you travel. With Bestaro, every adventure adds more value to your next one — turning every journey into a smarter, more rewarding experience.";

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [showBack, setShowBack] = useState(false);

  return (
    <div className="flex justify-center px-4 py-10">
      <motion.div
        ref={ref}
        className="flex flex-col-reverse md:flex-row-reverse items-center max-w-6xl w-full bg-white/30 backdrop-blur-lg rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 gap-8 md:gap-20 overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Description side */}
        <motion.div
          className="flex-1 flex flex-col gap-6 text-center md:text-left"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {title}
          </h2>
          <p className="text-gray-700 text-base md:text-lg">{description}</p>

          <motion.button
            onClick={() => router.push("/bestaro")}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 10px 20px rgba(0,0,0,0.2)",
            }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 w-fit px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-blue-500 transition-all duration-300"
          >
            Explore More
          </motion.button>
        </motion.div>

        {/* Card side with smooth image swap */}
        {/* Card side with 3D flip */}
        {/* Card side with 3D flip */}
        <motion.div
          onClick={() => setShowBack(!showBack)}
          style={{
            width: "100%",
            maxWidth: 420,
            height: "auto",
            aspectRatio: "420 / 265",
            margin: "0 auto",
            perspective: 1000,
            cursor: "pointer",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
          }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0px 20px 40px rgba(0,0,0,0.25)",
            transition: { duration: 0.3, ease: "easeOut" },
          }}
          animate={{
            rotate: isInView
              ? [0, -5, 5, -5, 5, 0] // shake keyframes
              : 0,
          }}
          transition={{
            duration: 0.6,
            ease: "easeInOut",
            delay: 0.5, // wait until card is visible
          }}
        >
          <motion.div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 16,
              transformStyle: "preserve-3d",
            }}
            animate={{ rotateY: showBack ? 180 : 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            {/* Front side */}
            <motion.div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 16,
                backfaceVisibility: "hidden",
                position: "absolute",
                top: 0,
                left: 0,
              }}
            >
              <Image
                src={cardFront}
                alt="Front Card"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 16,
                  objectFit: "cover",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(255,255,255,0.1)",
                  //   backdropFilter: "blur(8px)",
                  borderRadius: 16,
                }}
              />
            </motion.div>

            {/* Back side */}
            <motion.div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 16,
                backfaceVisibility: "hidden",
                position: "absolute",
                top: 0,
                left: 0,
                rotateY: 180,
              }}
            >
              <Image
                src={cardBack}
                alt="Back Card"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 16,
                  objectFit: "cover",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(255,255,255,0.1)",
                  //   backdropFilter: "blur(8px)",
                  borderRadius: 16,
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TourismCard;
