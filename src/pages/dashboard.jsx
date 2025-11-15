"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

// ✅ Header Component
const Header = () => (
  <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-20">
    <div className="flex items-center space-x-3">
      <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
    </div>
    <nav className="space-x-4 hidden md:flex">
      <Link href="#" className="text-gray-700 hover:text-blue-500 transition">
        Profile
      </Link>
      <Link href="#" className="text-gray-700 hover:text-blue-500 transition">
        Points
      </Link>
      <Link href="#" className="text-gray-700 hover:text-blue-500 transition">
        Offers
      </Link>
    </nav>
  </header>
);

// ✅ Footer Component
const Footer = () => (
  <footer className="bg-white shadow-inner px-6 py-4 mt-12">
    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
      <div className="flex items-center space-x-3">
        <img src="/logo.png" alt="Logo" className="h-8 w-auto" />
      </div>
      <div className="flex space-x-4 text-gray-600">
        <Link href="/">Home</Link>
        <Link href="/offers">Offers</Link>
        <Link href="/points">Points</Link>
        <Link href="/profile">Profile</Link>
      </div>
    </div>
  </footer>
);

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const packageImages = [
    {
      id: 1,
      name: "Beach Escape",
      details: "Relaxing beach package",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 2,
      name: "Mountain Adventure",
      details: "Explore the mountains and nature",
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 3,
      name: "City Lights",
      details: "Experience the urban nightlife",
      image:
        "https://images.unsplash.com/photo-1508051123996-69f8caf4891e?auto=format&fit=crop&w=1000&q=80",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    router.push("/");
  };

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      router.replace("/");
    } else {
      setTimeout(() => {
        setUser({
          name: "Jeremy Rose",
          email: "hello@jeremyrose.com",
          address: "525 E 68th Street, New York, NY 10651",
          phone: "+1 123 456 7890",
          website: "www.jeremyrose.com",
          birthday: "June 5, 1992",
          gender: "Male",
          role: "Product Designer",
          location: "New York, NY",
          rating: 8.6,
          avatar:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
          works: [
            {
              title: "Spotify New York",
              address: "170 William Street",
              type: "Primary",
            },
            {
              title: "Metropolitan Museum",
              address: "525 E 68th Street",
              type: "Secondary",
            },
          ],
          skills: [
            "Branding",
            "UI/UX",
            "Web Design",
            "Packaging",
            "Print & Editorial",
          ],
          packages: packageImages,
        });
        setLoading(false);
      }, 500);
    }
  }, [router]);

  if (loading || !user) {
    return <p className="p-6 text-center text-gray-500">Loading Profile...</p>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-blue-500">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 bg-blue-500 text-gray-800 overflow-y-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white mx-auto max-w-6xl mt-10 mb-16 rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="flex flex-col md:flex-row p-8 gap-8">
            {/* Left Side */}
            <div className="md:w-1/3 flex flex-col items-center text-center md:text-left">
              <img
                src={user.avatar}
                alt="Profile"
                className="w-40 h-40 object-cover rounded-lg mb-6"
              />
              <div className="w-full">
                <h2 className="text-gray-800 font-semibold mb-3">Work</h2>
                {user.works.map((work, i) => (
                  <div key={i} className="mb-3">
                    <p className="font-semibold flex justify-between">
                      {work.title}
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          work.type === "Primary"
                            ? "bg-blue-500 text-white"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {work.type}
                      </span>
                    </p>
                    <p className="text-sm text-gray-500">{work.address}</p>
                  </div>
                ))}

                <h2 className="text-gray-800 font-semibold mt-6 mb-2">
                  Skills
                </h2>
                <ul className="text-gray-600 text-sm space-y-1">
                  {user.skills.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-blue-500 font-medium">{user.role}</p>
              <p className="text-gray-500 mb-4">{user.location}</p>

              <div className="flex items-center space-x-2 mb-6">
                <p className="text-lg font-semibold">{user.rating}</p>
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(user.rating / 2)
                          ? "text-blue-500"
                          : "text-gray-300"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.286 3.955c.3.921-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.784.57-1.838-.197-1.539-1.118l1.285-3.955a1 1 0 00-.364-1.118L2.17 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.955z" />
                    </svg>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                  onClick={() => handleLogout()}
                >
                  Send Message
                </button>
                <button className="border border-blue-500 text-blue-500 px-4 py-2 rounded-lg hover:bg-blue-50">
                  Contacts
                </button>
                <button className="text-gray-500 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100">
                  Report User
                </button>
              </div>

              <div className="border-b flex space-x-6 mb-6">
                <button className="pb-2 border-b-2 border-blue-500 text-blue-500 font-medium">
                  About
                </button>
                <button className="pb-2 text-gray-500 hover:text-blue-500">
                  Timeline
                </button>
              </div>

              <div className="space-y-3 text-sm text-gray-700">
                <p>
                  <strong>Phone:</strong>{" "}
                  <span className="text-blue-500">{user.phone}</span>
                </p>
                <p>
                  <strong>Address:</strong> {user.address}
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <span className="text-blue-500">{user.email}</span>
                </p>
                <p>
                  <strong>Website:</strong>{" "}
                  <Link
                    href={`https://${user.website}`}
                    className="text-blue-500"
                  >
                    {user.website}
                  </Link>
                </p>
                <p>
                  <strong>Birthday:</strong> {user.birthday}
                </p>
                <p>
                  <strong>Gender:</strong> {user.gender}
                </p>
              </div>
            </div>
          </div>

          {/* ✅ Tour Packages Section */}
          <div className="bg-gray-50 px-8 py-10 border-t">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
              Tour Packages
            </h2>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.2 } },
              }}
              className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide"
            >
              {user.packages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  whileHover={{ scale: 1.05 }}
                  className="min-w-[280px] bg-white rounded-2xl overflow-hidden shadow-md flex-shrink-0"
                >
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800">{pkg.name}</h3>
                    <p className="text-gray-600 text-sm">{pkg.details}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
