"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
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
      <div
        className="text-white px-6 py-10"
        style={{ background: "linear-gradient(to right, #0d9dff, #0077d8)" }}
      >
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

            <Link href="/international-packages" className="hover:opacity-80 transition">
              International Packages
            </Link>
            <Link href="/domestic-packages" className="hover:opacity-80 transition">
              Domestic Packages
            </Link>
            <button className="text-left hover:opacity-80 transition font-normal" onClick={onClick}>
              Contact Us
            </button>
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
  const pathname = usePathname();
  const [showTopBar, setShowTopBar] = useState(true);
  const [userName, setUserName] = useState(null);
  const [password, setPassWord] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [step, setStep] = useState("login");

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Auto-open Contact Us popup on first visit
  useEffect(() => {
    const hasVisited = sessionStorage.getItem("bestours_visited");
    if (!hasVisited) {
      sessionStorage.setItem("bestours_visited", "true");
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);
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

  // Handle smooth redirection to home
  const [isNavigating, setIsNavigating] = useState(false);
  const handleHomeClick = (e) => {
    e.preventDefault();
    setIsNavigating(true);
    // Snappier transition (200ms instead of 400ms)
    setTimeout(() => {
      router.push("/");
    }, 200);
  };

  useEffect(() => {
    // Reset navigation state when route changes (new page mounts)
    setIsNavigating(false);
  }, [router]);

  return (
    <>
      {/* Page Transition Overlay */}
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-white z-[9999] flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center"
            >
              <img src="/logo.png" alt="Loading" className="h-16 w-auto animate-pulse" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.header
        initial={{ y: 0 }}
        animate={{ y: showTopBar ? 0 : -40 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 w-full z-50 flex flex-col overflow-x-hidden"
      >
        {/* Top Contact Bar */}
        <div
          className="w-full h-[40px] shrink-0 transition-all duration-300 text-white text-[10px] sm:text-xs md:text-sm flex items-center justify-between px-4 sm:px-10 py-2"
          style={{ background: "linear-gradient(to right, #0d9dff, #0077d8)" }}
        >
          <div className="flex items-center gap-4">
            <a
              href="tel:+91 9778392081"
              className="flex items-center gap-1 sm:gap-2 hover:opacity-90 whitespace-nowrap"
            >
              <FiPhoneCall className="text-xs sm:text-sm" />
              <span>+91 9778392081</span>
            </a>
          </div>
          <div className="flex items-center gap-2 sm:gap-6">
            <a
              href="mailto:plan@bestours.in"
              className="flex items-center gap-1 sm:gap-2 hover:opacity-90 transition whitespace-nowrap"
            >
              <FiMail className="text-xs sm:text-sm" />
              <span>plan@bestours.in</span>
            </a>

            <a
              href="https://www.instagram.com/bestourplanners?igsh=MWhnemc2dngxN3dlYg=="
              className="hover:opacity-80 transition shrink-0"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="text-xs sm:text-sm" />
            </a>
          </div>
        </div>

        {/* White Navbar */}
        <nav
          className={`w-full px-4 pt-4 pb-6 flex items-center justify-between transition-all duration-300 relative z-40 ${scrolled ? "shadow-md" : "shadow-sm"
            }`}
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.98)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)"
          }}
        >
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-10 w-auto cursor-pointer hover:scale-105 transition-transform"
              onClick={handleHomeClick}
            />
          </div>

          {/* Navigation Links - Desktop Only */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8 font-semibold text-gray-700">
            <Link
              href="/"
              className={`hover:text-blue-600 transition-all duration-200 ${pathname === "/" ? "text-blue-600 border-b-2 border-blue-600 pb-1" : ""
                }`}
            >
              Home
            </Link>
            <Link
              href="/international-packages"
              className={`hover:text-blue-600 transition-all duration-200 ${pathname === "/international-packages" ? "text-blue-600 border-b-2 border-blue-600 pb-1" : ""
                }`}
            >
              International Packages
            </Link>
            <Link
              href="/domestic-packages"
              className={`hover:text-blue-600 transition-all duration-200 ${pathname === "/domestic-packages" ? "text-blue-600 border-b-2 border-blue-600 pb-1" : ""
                }`}
            >
              Domestic Packages
            </Link>
            <button
              onClick={() => setIsOpen(true)}
              className="hover:text-blue-600 transition-colors font-semibold"
            >
              Contact Us
            </button>
          </div>

          {/* Desktop Login / Mobile Drawer Trigger */}
          <div className="flex items-center space-x-3">
            {/* Desktop Login Button */}
            <div className="hidden md:block">
              <button
                className="gradient-border-btn"
                onClick={() => setShowLogin(true)}
              >
                <span className="login-text">Customer Login</span>
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center space-x-2">
              <button
                className="gradient-border-btn"
                onClick={() => setShowLogin(true)}
              >
                <span className="login-text text-xs py-1 px-3 min-w-[60px]">Customer Login</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="text-gray-700 hover:text-[#0077d8] p-1.5 transition-colors focus:outline-none"
                aria-label="Toggle Menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>

            <style jsx>
              {`
      .gradient-border-btn {
        background: linear-gradient(to right, #0d9dff, #0077d8);
        border: none;
        padding: 1.5px;
        border-radius: 9999px;
        cursor: pointer;
        display: inline-block;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
      }
      .gradient-border-btn:hover {
        opacity: 0.9;
      }
      .gradient-border-btn .login-text {
        display: block;
        background-color: #fff;
        color: #0077d8;
        font-weight: 600;
        font-size: 14px;
        padding: 4px 16px;
        border-radius: 9999px;
        text-align: center;
        min-width: 70px;
      }
      @media (min-width: 640px) {
        .gradient-border-btn .login-text {
          font-size: 16px;
          padding: 6px 20px;
          min-width: 80px;
        }
      }
    `}
            </style>
          </div>
        </nav>
      </motion.header>
      {/* Main content with padding top to avoid content behind navbar */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="pt-24 lg:pt-[104px] w-full overflow-x-hidden"
      >
        {children}
      </motion.div>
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
              <div
                className="absolute inset-x-0 top-0 h-2"
                style={{ background: "linear-gradient(to right, #0d9dff, #0077d8)" }}
              ></div>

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
    ${isPendingSignUp ? "opacity-70 cursor-not-allowed" : ""}`}
                      style={{ background: "linear-gradient(to right, #0d9dff, #0077d8)" }}
                    >
                      {isPendingSignUp ? (
                        <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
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
                      className="text-center text-sm text-blue-600 mt-2 cursor-pointer"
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
                      className={'flex items-center justify-center text-white py-3 rounded-lg mt-3 font-semibold shadow-md'}
                      style={{ background: "linear-gradient(to right, #0d9dff, #0077d8)" }}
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

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  position: "fixed",
                  inset: 0,
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  width: "100vw",
                  height: "100vh",
                  backgroundColor: "rgba(0,0,0,0.55)",
                  zIndex: 9998
                }}
              />
              {/* Drawer */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                style={{
                  position: "fixed",
                  top: 0,
                  right: 0,
                  bottom: 0,
                  width: "80%",
                  maxWidth: "320px",
                  height: "100vh",
                  backgroundColor: "#ffffff",
                  zIndex: 9999,
                  boxShadow: "-8px 0 30px rgba(0,0,0,0.18)",
                  display: "flex",
                  flexDirection: "column",
                  padding: "24px",
                  overflowY: "auto"
                }}
              >
                {/* Drawer Header */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                  <img src="/logo.png" alt="Logo" className="h-8 w-auto" />
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-gray-500 hover:text-gray-700 text-2xl p-1"
                  >
                    ✕
                  </button>
                </div>

                {/* Drawer Links */}
                <div className="flex flex-col space-y-6 text-lg font-semibold text-gray-700">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`hover:text-blue-600 transition-colors ${pathname === "/" ? "text-blue-600" : ""
                      }`}
                  >
                    Home
                  </Link>
                  <Link
                    href="/international-packages"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`hover:text-blue-600 transition-colors ${pathname === "/international-packages" ? "text-blue-600" : ""
                      }`}
                  >
                    International Packages
                  </Link>
                  <Link
                    href="/domestic-packages"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`hover:text-blue-600 transition-colors ${pathname === "/domestic-packages" ? "text-blue-600" : ""
                      }`}
                  >
                    Domestic Packages
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsOpen(true);
                    }}
                    className="text-left hover:text-blue-600 transition-colors font-semibold"
                  >
                    Contact Us
                  </button>
                </div>

                {/* Drawer Footer */}
                <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-4">
                  <button
                    className="gradient-border-btn w-full"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setShowLogin(true);
                    }}
                  >
                    <span className="login-text py-2">Customer Login</span>
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <ContactModal isOpen={isOpen} setIsOpen={setIsOpen} />
      </AnimatePresence>
    </>
  );
};
