"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useGetUserProfile } from "../api";
import { useUserData } from "../store/auth";
import AdminView from "./AdminView";
import TravelerProfile from "./TravelerProfile";
import { queryClient } from "../api/APIProvider";

/* -------------------------
   Header
------------------------- */
const Header = ({ onLogout }: { onLogout: () => void }) => {
  const router = useRouter();

  return (
    <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-20">
      <img
        src="/logo.png"
        alt="Logo"
        className="h-10 w-auto cursor-pointer"
        onClick={() => router.replace("/")}
      />
      <button
        onClick={onLogout}
        className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-600 transition"
      >
        Logout
      </button>
    </header>
  );
};

/* -------------------------
   Footer
------------------------- */
const Footer = () => (
  <footer className="bg-white shadow-inner px-6 py-4 mt-12">
    <div className="flex justify-center text-sm text-gray-600">
      © {new Date().getFullYear()}
    </div>
  </footer>
);

/* -------------------------
   Loader (Spinner + Animated Text)
------------------------- */
const PageLoader = () => (
  <div className="flex-1 flex flex-col items-center justify-center space-y-4">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />

    <p className="text-blue-600 font-medium text-sm tracking-wide">
      Loading
      <span className="inline-block animate-pulse">.</span>
      <span className="inline-block animate-pulse delay-150">.</span>
      <span className="inline-block animate-pulse delay-300">.</span>
    </p>
  </div>
);

/* -------------------------
   Main Page
------------------------- */
export default function ProfilePage() {
  const router = useRouter();
  const { setUserRole } = useUserData();
  const [initialLoading, setInitialLoading] = useState(true);

  const {
    data: userData,
    isLoading: isUserLoading,
    isRefetching,
    isError,
  } = useGetUserProfile({});

  /* -------------------------
     Auth Guard
  ------------------------- */
  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      router.replace("/");
      return;
    }

    if (userData) {
      setTimeout(() => setInitialLoading(false), 200);
    }
  }, [userData, router]);

  /* -------------------------
     Auto logout on API error
  ------------------------- */
  useEffect(() => {
    if (isError) {
      handleLogout();
    }
  }, [isError]);

  /* -------------------------
     Logout
  ------------------------- */
  const handleLogout = () => {
    localStorage.clear();
    setUserRole(null);
    queryClient.clear();
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

    setTimeout(() => {
      router.replace("/");
    }, 200);
  };

  /* -------------------------
     Initial Loading
  ------------------------- */
  if (initialLoading) {
    return (
      <p className="p-6 text-center text-gray-500">Loading Dashboard...</p>
    );
  }

  /* -------------------------
     Render
  ------------------------- */
  return (
    <div className="min-h-screen flex flex-col bg-blue-50">
      <Header onLogout={handleLogout} />
      {isUserLoading ? (
        <PageLoader />
      ) : userData?.data?.role !== "customer" ? (
        <AdminView userData={userData?.data} />
      ) : (
        <TravelerProfile userData={userData?.data} />
      )}

      <Footer />
    </div>
  );
}
