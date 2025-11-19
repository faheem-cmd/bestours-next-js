"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import { FiPhoneCall, FiLogIn, FiMail } from "react-icons/fi";
import toast from "react-hot-toast";
import { FaPlaneDeparture } from "react-icons/fa";
import card3 from "../Layout/card3.png";
import {
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import Image from "next/image";
import { useSignInWithEmail } from "../../api";

import { usePackageData, useUserData } from "../../store/auth";
// Bottom navigation (Mobile only)

const BottomBar = () => {
  return (
    <footer className="mt-10">
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Contact Info */}
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg mb-2">Contact Us</h3>
            <p className="flex items-center gap-2 hover:opacity-90 transition">
              <FiPhoneCall /> +91 80826 48902
            </p>
            <p className="flex items-center gap-2 hover:opacity-90 transition">
              <FiMail /> info@example.com
            </p>
            <p className="flex items-center gap-2 hover:opacity-90 transition">
              <FaMapMarkerAlt /> 123 Main Street, City, India
            </p>
          </div>

          {/* Social Media */}
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg mb-2">Follow Us</h3>
            <div className="flex gap-4 mt-1">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition"
              >
                <FaFacebookF className="w-6 h-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition"
              >
                <FaTwitter className="w-6 h-6" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition"
              >
                <FaInstagram className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg mb-2">Quick Links</h3>
            <a href="/" className="hover:opacity-80 transition">
              Home
            </a>
            <a href="/about" className="hover:opacity-80 transition">
              About
            </a>
            <a href="/contact" className="hover:opacity-80 transition">
              Contact
            </a>
            <a href="/dashboard" className="hover:opacity-80 transition">
              Dashboard
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-8 text-sm opacity-90">
          © {new Date().getFullYear()} Your Company Name. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export const MainLayout = ({ children }) => {
  const { userRole, setUserRole } = useUserData();
  const [showLogin, setShowLogin] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const [showTopBar, setShowTopBar] = useState(true);
  const [userName, setUserName] = useState(null);
  const [password, setPassWord] = useState(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 10);

      if (currentScrollY < 10) {
        setShowTopBar(true);
      } else if (currentScrollY > lastScrollY) {
        setShowTopBar(false);
      } else {
        setShowTopBar(true);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = () => {
    const section = document.getElementById("target-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  // Scroll effect for navbar background and shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { mutate: signIn, isPending: isPendingSignUp } = useSignInWithEmail({
    onSuccess: (data) => {
      if (data?.status === 200 && data?.isActive) {
        toast.success(data?.message);
        const accessToken = data?.data?.tokens?.accessToken; // Simulated auth token
        localStorage.setItem("authToken", accessToken);
        setShowLogin(false);
        router.push("/dashboard");
      }
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  // Handle login form submit
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    signIn({ email: userName, password: password });
  };

  return (
    <>
      {/* Navbar */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: showTopBar ? 0 : -50 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-blue-500 transition-all duration-300 text-white text-sm z-50 flex items-center justify-between px-4 sm:px-10 py-2"
      >
        <div className="flex items-center gap-4">
          <a
            href="tel:+918082648902"
            className="flex items-center gap-2 hover:opacity-90"
          >
            <FiPhoneCall />
            +91 8082648902
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="mailto:hello@planvacations.in"
            className="flex items-center gap-2 hover:opacity-90"
          >
            <FiMail /> hello@bestours.in
          </a>
          <a href="#" className="hover:opacity-80 transition">
            <FaInstagram />
          </a>
        </div>
      </motion.div>
      {/* Top green contact bar */}

      {/* White navbar just below the green bar */}
      <nav
        className={`fixed w-full z-40 px-4 py-3 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-md"
            : "bg-white/80 backdrop-blur-md shadow-none"
        }`}
        style={{
          top: showTopBar ? "40px" : "0px",
          transition: "top 0.4s ease",
        }}
      >
        {/* Logo */}
        <div className="flex items-center">
          <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
          <div style={{ width: 30, height: 60 }}></div>
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-4">
          <button
            className="gradient-border-btn"
            onClick={() => setShowLogin(true)}
          >
            <span className="login-text">Login</span>{" "}
          </button>
          <style jsx>
            {
              ".gradient-border-btn { background: linear-gradient( to right, #3b82f6, #8b5cf6 ); /* same gradient */ border: none; padding: 1.5px; /* thin gradient border */ border-radius: 9999px; /* full pill shape */ cursor: pointer; display: inline-block; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* match shadow-md */ transition: all 0.3s ease; } .gradient-border-btn:hover { opacity: 0.9; /* subtle hover effect like Tailwind */ } .gradient-border-btn .login-text { display: block; background-color: #fff; /* white inner pill */ color: #8b5cf6; /* purple text matching gradient start */ font-weight: 600; /* font-medium */ font-size: 16px; /* text-base ~ Tailwind */ padding: 6px 20px; /* match px-5 py-2 */ border-radius: 9999px; text-align: center; min-width: 80px; /* optional: make width consistent */ }"
            }
          </style>
          {/* <div className="flex items-center gap-3">
            <button
              onClick={() => setShowLogin(true)}
              className="px-5 py-2 rounded-full text-white text-base font-medium bg-gradient-to-r from-purple-500 to-blue-500 hover:from-blue-500 hover:to-purple-500 shadow-md transition-all"
            >
              Book Now
            </button>
          </div> */}
        </div>
      </nav>

      {/* Main content with padding top to avoid content behind navbar */}
      <div className="pt-20">{children}</div>

      {/* Bottom navigation bar for mobile */}
      <BottomBar />

      {/* Floating Call Button on Mobile */}
      <a
        href="tel:+918082648902"
        className="sm:hidden fixed bottom-20 right-4 z-50 bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-blue-700 transition"
      >
        <FiPhoneCall className="text-xl" />
        Call
      </a>

      {/* Login Modal */}
      <AnimatePresence>
        {showLogin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-xl shadow-lg w-full max-w-sm p-6 relative"
            >
              {/* Close button */}
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-lg"
                onClick={() => setShowLogin(false)}
                aria-label="Close Login Modal"
              >
                ✕
              </button>

              <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

              <form
                className="flex flex-col gap-4"
                onSubmit={handleLoginSubmit}
              >
                <input
                  type="email"
                  placeholder="Email"
                  className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                  aria-label="Email"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                  aria-label="Password"
                  value={password}
                  onChange={(e) => setPassWord(e.target.value)}
                />
                <button
                  type="submit"
                  className="text-white py-2 px-4 rounded transition"
                  style={{
                    background: "linear-gradient(to right, #8b5cf6, #3b82f6)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#3b82f6")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#3b82f6")
                  }
                  onClick={() => setShowLogin(true)}
                >
                  Login
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
