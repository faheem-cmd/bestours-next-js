"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiPhoneCall, FiLogIn, FiMail } from "react-icons/fi";
import toast from "react-hot-toast";
import { FaPlaneDeparture } from "react-icons/fa";
import card3 from "../Layout/card3.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import {
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import Image from "next/image";
import {
  useResetPassword,
  useSendOtp,
  useSignInWithEmail,
  useVerifyOtp,
} from "../../api";

import { usePackageData, useUserData } from "../../store/auth";
import ContactModal from "../ContactModal";
// Bottom navigation (Mobile only)

const BottomBar = ({ onClick }) => {
  return (
    <footer className="mt-10">
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Contact Info */}
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg mb-2">Contact Us</h3>
            <a
              href="tel:+91 9778392081"
              className="flex items-center gap-2 hover:opacity-90"
            >
              <p className="flex items-center gap-2 hover:opacity-90 transition">
                <FiPhoneCall /> +91 9778392081
              </p>
            </a>
            <a
              href="tel:+91 9207392081"
              className="flex items-center gap-2 hover:opacity-90"
            >
              <p className="flex items-center gap-2 hover:opacity-90 transition">
                <FiPhoneCall /> +91 9207392081
              </p>
            </a>
            <a
              href="mailto:plan@bestours.in"
              className="flex items-center gap-2 hover:opacity-90 transition"
            >
              <FiMail />
              <span>plan@bestours.in</span>
            </a>

            <div style={{ top: 20 }}>
              <p className="flex items-start gap-2 hover:opacity-90 transition">
                <FaMapMarkerAlt />
                S7, 2nd floor, Ajiyal Complex, Kochi
                <br />
                Kakkanad, Kerala, 682030
              </p>
            </div>
          </div>

          {/* Social Media */}
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg mb-2">Follow Us</h3>
            <div className="flex gap-4 mt-1">
              <a
                href="  https://www.facebook.com/people/Bestours/61566010511281/?rdid=hcT18hZjLOXcVNSm&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F19ucNimrQV%2F"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition"
              >
                <FaFacebookF className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/bestourplanners?igsh=MWhnemc2dngxN3dlYg=="
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition"
              >
                <FaInstagram className="w-6 h-6" />
              </a>

              <a
                href="https://wa.me/919778392081"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition"
              >
                <FaWhatsapp className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg mb-2">Quick Links</h3>

            <a className="hover:opacity-80 transition" onClick={onClick}>
              Contact
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-8 text-sm opacity-90">
          © {new Date().getFullYear()} Bestours All rights reserved.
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
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState("login");
  const [resetEmail, setResetEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleClose = () => {
    setShowLogin(false);
    setStep("login");
    setNewPassword("");
    setResetEmail("");
    setConfirmPass("");
    setOtp("");
    setShowPassword1(false);
    setShowPassword2(false);
  };

  const sendOtp = async () => {
    if (!resetEmail) return toast.error("Enter email");
    sendResetOtp({
      email: resetEmail,
    });
  };

  const verifyOtp = async () => {
    if (!otp) return toast.error("Enter OTP");
    verifyOtpCode({
      email: resetEmail,
      otp: otp,
    });
  };

  const resetPassword = async () => {
    if (!newPassword || !confirmPass) return toast.error("Enter all fields");
    if (newPassword !== confirmPass)
      return toast.error("Passwords do not match");
    resetPasswordUser({
      email: resetEmail,
      otp: otp,
      newPassword: newPassword,
    });
  };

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

  const { mutate: sendResetOtp, isPending: isSending } = useSendOtp({
    onSuccess: (data) => {
      if (data?.success) {
        toast.success(data?.message);
        setStep("otp");
      }
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: verifyOtpCode, isPending: isVerify } = useVerifyOtp({
    onSuccess: (data) => {
      if (data?.success) {
        toast.success(data?.message);
        setStep("reset");
      }
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: resetPasswordUser, isPending: isReset } = useResetPassword({
    onSuccess: (data) => {
      if (data?.success) {
        toast.success("Password reset successfully");
        setStep("login"); // go back to login
        setResetEmail("");
        setConfirmPass("");
        setNewPassword("");
        setOtp("");
        setUserName(null);
        setPassWord(null);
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
            href="tel:+91 9778392081"
            className="flex items-center gap-2 hover:opacity-90"
          >
            <FiPhoneCall />
            +91 9778392081
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="mailto:plan@bestours.in"
            className="flex items-center gap-2 hover:opacity-90 transition"
          >
            <FiMail />
            <span>plan@bestours.in</span>
          </a>

          <a
            href="https://www.instagram.com/bestourplanners?igsh=MWhnemc2dngxN3dlYg=="
            className="hover:opacity-80 transition"
          >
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
          <img
            src="/logo.png"
            alt="Logo"
            className="h-10 w-auto"
            onClick={() => router.replace("/")}
          />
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
      <BottomBar onClick={() => setIsOpen(true)} />
      {/* Floating Call Button on Mobile */}
      <a
        href="tel:+91 9778392081"
        className="sm:hidden fixed bottom-20 right-4 z-50 bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-blue-700 transition"
      >
        <FiPhoneCall className="text-xl" />
        Call
      </a>
      {/* Login Modal */};{/* Login + Forgot Password Modal */}
      <AnimatePresence>
        {showLogin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 relative overflow-hidden"
            >
              <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-indigo-500 to-blue-500"></div>

              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
                onClick={() => {
                  handleClose();
                }}
              >
                ✕
              </button>

              {/* ----- FORGOT PASSWORD STEPS STATE ----- */}
              {step === "login" && (
                <>
                  <h2 className="text-2xl font-semibold text-center mt-2 mb-6 text-gray-800">
                    Welcome Back
                  </h2>

                  <form
                    className="flex flex-col gap-5"
                    onSubmit={handleLoginSubmit}
                  >
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        value={userName}
                        required
                        onChange={(e) => setUserName(e.target.value)}
                      />
                    </div>

                    <div className="flex flex-col gap-1 relative">
                      <label className="text-sm font-medium text-gray-700">
                        Password
                      </label>
                      <div className="flex items-center w-full border border-gray-300 rounded-lg px-3">
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          required
                          value={password}
                          onChange={(e) => setPassWord(e.target.value)}
                          className="flex-1 py-2 outline-none"
                        />

                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="ml-2 text-gray-500"
                        >
                          {!showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={isPendingSignUp}
                      className={`flex items-center justify-center text-white py-3 rounded-lg mt-3 font-semibold shadow-md
    bg-gradient-to-r from-indigo-600 to-blue-500
    ${isPendingSignUp ? "opacity-70 cursor-not-allowed" : ""}`}
                    >
                      {isPendingSignUp ? (
                        <svg
                          className="animate-spin h-5 w-5 text-white"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                          />
                        </svg>
                      ) : (
                        "Login"
                      )}
                    </button>

                    {/* Forgot password */}
                    <p
                      className="text-center text-sm text-indigo-600 mt-2 cursor-pointer"
                      onClick={() => setStep("email")}
                    >
                      Forgot Password?
                    </p>
                  </form>
                </>
              )}

              {/* ---------- STEP 1 : ENTER EMAIL ---------- */}
              {step === "email" && (
                <>
                  <h2 className="text-xl font-semibold text-center mb-6">
                    Reset Password
                  </h2>

                  <div className="flex flex-col gap-5">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                    />

                    <button
                      disabled={isSending}
                      className="text-white py-3 rounded-lg font-semibold shadow-md bg-gradient-to-r from-indigo-600 to-blue-500"
                      onClick={sendOtp}
                    >
                      {isSending ? "Please wait..." : " Send OTP"}
                    </button>

                    <p
                      className="text-center text-sm text-gray-600 cursor-pointer"
                      onClick={() => setStep("login")}
                    >
                      Back to Login
                    </p>
                  </div>
                </>
              )}

              {/* ---------- STEP 2 : OTP VERIFY ---------- */}
              {step === "otp" && (
                <>
                  <h2 className="text-xl font-semibold text-center mb-6">
                    Verify OTP
                  </h2>

                  <div className="flex flex-col gap-5">
                    <input
                      type="text"
                      placeholder="Enter OTP"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                    />

                    <button
                      className="text-white py-3 rounded-lg font-semibold shadow-md bg-gradient-to-r from-indigo-600 to-blue-500"
                      onClick={verifyOtp}
                    >
                      {isVerify ? "Verifying..." : "Verify OTP"}
                    </button>

                    <p
                      className="text-center text-sm text-gray-600 cursor-pointer"
                      onClick={() => setStep("email")}
                    >
                      Change Email
                    </p>
                  </div>
                </>
              )}

              {/* ---------- STEP 3 : RESET PASSWORD ---------- */}
              {step === "reset" && (
                <>
                  <h2 className="text-xl font-semibold text-center mb-6">
                    Set New Password
                  </h2>

                  <div className="flex flex-col gap-5">
                    <div className="flex items-center w-full border border-gray-300 rounded-lg px-3">
                      <input
                        placeholder="New Password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="flex-1 py-2 outline-none"
                        type={showPassword1 ? "text" : "password"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword1((prev) => !prev)}
                        className="ml-2 text-gray-500"
                      >
                        {!showPassword1 ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                    <div className="flex items-center w-full border border-gray-300 rounded-lg px-3">
                      <input
                        placeholder="Confirm Password"
                        value={confirmPass}
                        onChange={(e) => setConfirmPass(e.target.value)}
                        className="flex-1 py-2 outline-none"
                        type={showPassword2 ? "text" : "password"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword2((prev) => !prev)}
                        className="ml-2 text-gray-500"
                      >
                        {!showPassword2 ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                    <button
                      className="text-white py-3 rounded-lg font-semibold shadow-md bg-gradient-to-r from-indigo-600 to-blue-500"
                      onClick={resetPassword}
                    >
                      Reset Password
                    </button>

                    <p
                      className="text-center text-sm text-gray-600 cursor-pointer"
                      onClick={() => setStep("login")}
                    >
                      Back to Login
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
        <ContactModal isOpen={isOpen} setIsOpen={setIsOpen} />
      </AnimatePresence>
    </>
  );
};
