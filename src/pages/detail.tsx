"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { MainLayout } from "../components/Layout/MainLayout";
import { usePackageData } from "../store/auth";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ContactModal from "../components/ContactModal";

export default function TourismPage() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const { packageData } = usePackageData();

  useEffect(() => {
    if (!packageData) {
      router.replace("/");
    }
  }, [packageData, router]);
  return (
    <MainLayout>
      <div style={{ width: "100%", backgroundColor: "#fff" }}>
        {/* ================= HERO SECTION ================= */}
        <section
          style={{
            position: "relative",
            height: "55vh",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            top: -50,
          }}
        >
          <Image
            src={packageData?.image_url || "/default-hero.jpg"}
            alt="Destination Hero"
            fill
            style={{
              objectFit: "cover",
              filter: "brightness(95%)",
            }}
            priority
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.35)",
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{
              position: "relative",
              textAlign: "center",
              color: "#fff",
              padding: "0 20px",
            }}
          >
            <h1
              style={{
                fontSize: "3rem",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              {packageData?.country + "   Packages"}
            </h1>
            <p
              style={{
                fontSize: "1.3rem",
                opacity: 0.9,
                fontWeight: 400,
              }}
            >
              People Don’t Take Trips, Trips Take People
            </p>
          </motion.div>
        </section>

        {/* ================= OVERVIEW SECTION ================= */}
        <section
          style={{
            maxWidth: "1200px",
            margin: "80px auto",
            padding: "0 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "#1e3a8a",
              marginBottom: "20px",
            }}
          >
            Overview
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{
              fontSize: "1.05rem",
              color: "#555",
              lineHeight: 1.8,
              textAlign: "justify",
              maxWidth: "900px",
            }}
          >
            {packageData?.description}
          </motion.p>

          {/* ================= BOOK NOW BUTTON ================= */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            style={{ marginTop: "40px" }}
          >
            <button
              style={{
                background: "linear-gradient(to right, #8b5cf6, #3b82f6)", // Tailwind from-purple-500 to-blue-500
                color: "white",
                padding: "10px 20px",
                borderRadius: "9999px", // fully rounded like px-5 py-2 in Tailwind
                fontSize: "1rem",
                fontWeight: "500",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
              onClick={() => setIsOpen(true)}
            >
              Book Now
            </button>
          </motion.div>
        </section>
      </div>
      <ContactModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </MainLayout>
  );
}
