"use client";

import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useGetUserProfile, useSignInWithEmail } from "../api";
import { useUserData } from "../store/auth";
import AdminView from "./AdminView";
import TravelerProfile from "./TravelerProfile";

/* -------------------------
   Header and Footer
   ------------------------- */
const Header = ({ onClick }: any) => (
  <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-20">
    <div className="flex items-center space-x-3">
      <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
    </div>
    <nav className="space-x-4 hidden md:flex">
      {/* <Link href="#" className="text-gray-700 hover:text-blue-500 transition">
        Profile
      </Link>
      <Link href="#" className="text-gray-700 hover:text-blue-500 transition">
        Points
      </Link> */}
      <Link
        href="#"
        className="text-gray-700 hover:text-blue-500 transition"
        onClick={onClick}
      >
        Logout
      </Link>
    </nav>
  </header>
);

const Footer = () => (
  <footer className="bg-white shadow-inner px-6 py-4 mt-12">
    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
      <div className="flex items-center space-x-3">
        <img src="/logo.png" alt="Logo" className="h-8 w-auto" />
        <span className="text-sm text-gray-600">
          © {new Date().getFullYear()}
        </span>
      </div>
    </div>
  </footer>
);

/* -------------------------
   Main Page
   ------------------------- */
export default function ProfilePage() {
  const router = useRouter();
  const { userRole, setUserRole } = useUserData();
  // Loading + logged-in user (profile shown to right)
  const [loading, setLoading] = useState(true);

  const {
    data: userData,
    isLoading: isUserLoading,
    refetch: refetchProfile,
    isRefetching: isRefetching,
    isError,
  } = useGetUserProfile();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      router.replace("/");
    } else {
      if (userData) {
        setLoading(false);
      }
    }
  }, [router, userData]);

  useEffect(() => {
    if (isError) {
      handleLogout();
    }
  }, [isError]);

  const handleLogout = async () => {
    try {
      // Clear tokens / session values
      localStorage.clear();
      setUserRole(null);

      setTimeout(() => {
        // If you use cookies:
        document.cookie =
          "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

        // Redirect to login
        router.replace("/");
      }, 200);
    } catch (e) {}
  };

  if (isUserLoading || loading) {
    return (
      <p className="p-6 text-center text-gray-500">Loading Dashboard...</p>
    );
  }
  console.log(userData);

  return (
    <div className="min-h-screen flex flex-col bg-blue-50">
      <Header onClick={() => handleLogout()} />
      {userData?.data?.isAdmin ? <AdminView /> : <TravelerProfile />}

      <Footer />
    </div>
  );
}
