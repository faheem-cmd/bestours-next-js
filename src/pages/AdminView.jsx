"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUpcomingPackages,
  updateProfile,
} from "../api";
import { useUserData } from "../store/auth";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FaSun, FaCloudSun, FaMoon } from "react-icons/fa";
import {
  FaUsers,
  FaPlus,
  FaWallet,
  FaSearch,
  FaUserEdit,
  FaTrash,
  FaEdit,
} from "react-icons/fa";

export default function AdminView({ userData }) {
  const router = useRouter();
  const { userRole } = useUserData();

  const [activeTab, setActiveTab] = useState("users");
  const LIMIT = 10;

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPageUpcoming, setCurrentPageUpcoming] = useState(1);
  const [totalPagesUpcoming, setTotalPagesUpcoming] = useState(1);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchQueryUpcoming, setSearchQueryUpcoming] = useState("");
  const [upcomingData, setUpcomingData] = useState([]);

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    cardNumber: "",
    isAdmin: false,
    address: "",
  });

  const [errors, setErrors] = useState({});

  const { data: usersList, refetch: refetchUsers } = getAllUsers({
    variables: { page: searchQuery ? 1 : currentPage, search: searchQuery },
  });

  const { data: upcomingDetails } = getUpcomingPackages({
    variables: {
      page: searchQueryUpcoming ? 1 : currentPageUpcoming,
      search: searchQueryUpcoming,
    },
  });

  useEffect(() => {
    if (usersList) {
      setUsers(usersList?.data);
      setCurrentPage(usersList?.currentPage || 1);
      setTotalPages(usersList?.totalPages || 1);
    }
  }, [usersList]);

  useEffect(() => {
    if (upcomingDetails) {
      setUpcomingData(upcomingDetails?.data);
      setCurrentPageUpcoming(upcomingDetails?.currentPage || 1);
      setTotalPagesUpcoming(upcomingDetails?.totalPages || 1);
    }
  }, [upcomingDetails]);

  const { mutate: signUp, isPending } = createUser({
    onSuccess: async (data) => {
      toast.success(data?.message);
      resetForm();
      await refetchUsers();
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: deleteUer } = deleteUser({
    onSuccess: () => {
      refetchUsers();
      toast.success("User Deleted Successfully");
      resetForm();
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: updateUser } = updateProfile({
    onSuccess: () => {
      toast.success("Updated successfully");
      resetForm();
      refetchUsers();
    },
    onError: (error) => toast.error(error?.message),
  });

  const resetForm = () => {
    setSelectedUserId(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      password: "",
      cardNumber: "",
      isAdmin: false,
      address: "",
    });
    setErrors({});
  };

  const validate = () => {
    const newErrors = {}; // <-- fresh object every time

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";

    if (!selectedUserId && !form.password?.trim()) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };
  const GreetingCard = () => {
    const date = new Date();
    const hour = date.getHours();

    // Greeting + Icon
    let greeting = "";
    let Icon = FaSun;

    if (hour < 12) {
      greeting = "Good Morning";
      Icon = FaSun;
    } else if (hour < 17) {
      greeting = "Good Afternoon";
      Icon = FaCloudSun;
    } else {
      greeting = "Good Evening";
      Icon = FaMoon;
    }

    // Standard date → "Wednesday, March 05, 2025"
    const formattedDate = date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "2-digit",
      year: "numeric",
    });

    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="p-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl shadow-lg 
                 text-white flex flex-col gap-3 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <Icon className="text-3xl" />
          <h2 className="text-2xl font-bold tracking-wide">{greeting}</h2>
        </div>

        <p className="text-md opacity-90 tracking-wide">{formattedDate}</p>
      </motion.div>
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    if (selectedUserId) {
      updateUser({
        id: selectedUserId,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        role: !!form.isAdmin ? "admin" : "customer",
        card_number: form?.cardNumber,
        address: form?.address,
      });
    } else {
      signUp({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password.trim(),
        role: !!form.isAdmin ? "admin" : "customer",
        card_number: form?.cardNumber,
        address: form?.address,
      });
    }
  };

  const handleEdit = (id) => {
    const u = users.find((x) => x._id === id);
    setSelectedUserId(id);
    setForm({
      name: u.name,
      email: u.email,
      phone: u.phone,
      cardNumber: u.card_number,
      password: "",
      isAdmin: u.role === "customer" ? false : true,
      address: u?.address,
    });
  };

  const handlDiscardEdit = (id) => {
    setSelectedUserId(null);
    resetForm();
  };

  const filteredUsers = users.filter((u) =>
    `${u?.createdAt}${u.name} ${u.email} ${u.phone}${u.card_number}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <main className="flex-1 bg-gradient-to-b from-purple-100 to-white min-h-screen text-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* HEADER */}
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-gray-900 mb-2"
        >
          Admin Dashboard
        </motion.h1>

        <p className="text-gray-600 mb-8">
          Manage users, roles, and admin controls.
        </p>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Card: Total Users */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-white rounded-3xl shadow-lg border flex items-center gap-4"
          >
            <div className="p-4 bg-purple-600 text-white rounded-2xl shadow">
              <FaUsers size={24} />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Total Customers</p>
              <h2 className="text-2xl font-bold">
                {users?.filter((item) => item?.role === "customer")?.length}
              </h2>
            </div>
          </motion.div>

          {/* Card: Wallet */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-white rounded-3xl shadow-lg border flex items-center gap-4"
          >
            <div className="p-4 bg-blue-600 text-white rounded-2xl shadow">
              <FaWallet size={24} />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Total Revanue (TAC)</p>
              <h2 className="text-2xl font-bold">
                ₹ {usersList?.totalTac ?? 0}
              </h2>
            </div>
          </motion.div>

          {/* Card: Add New User */}
          <GreetingCard />
        </div>

        {/* MAIN SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* USER FORM */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl shadow-xl p-6 border"
          >
            <h3 className="text-xl font-semibold mb-4">
              {selectedUserId ? "Edit User" : "Create User"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="input-box"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <p className="error">{errors.name}</p>}

              <input
                type="email"
                placeholder="Email"
                className="input-box"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <p className="error">{errors.email}</p>}

              <input
                type="text"
                placeholder="Phone"
                className="input-box"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              {errors.phone && <p className="error">{errors.phone}</p>}
              <input
                type="text"
                placeholder="Bestaro Card Number"
                className="input-box"
                value={form.cardNumber}
                onChange={(e) =>
                  setForm({ ...form, cardNumber: e.target.value })
                }
              />
              {errors.card && <p className="error">{errors.card}</p>}

              <textarea
                className="input-box2"
                placeholder="Enter address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />

              {!selectedUserId && (
                <>
                  <div className="flex items-center w-full border border-gray-300 rounded-lg px-3 focus-within:ring-2 focus-within:ring-indigo-500 transition input-box">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      className="flex-1 py-2 focus:outline-none bg-transparent"
                      value={form.password}
                      onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                      }
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="ml-2 text-gray-500 hover:text-gray-700"
                    >
                      {!showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="error">{errors.password}</p>
                  )}
                </>
              )}

              {userData?.role === "super-admin" && (
                <label className="flex items-center gap-2 text-sm mt-3">
                  <input
                    type="checkbox"
                    checked={form.isAdmin}
                    onChange={(e) =>
                      setForm({ ...form, isAdmin: e.target.checked })
                    }
                  />
                  Admin user
                </label>
              )}
              <button
                className="btn-primary w-full mt-3 flex items-center justify-center"
                disabled={isPending}
              >
                {isPending ? (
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
                ) : selectedUserId ? (
                  "Update User"
                ) : (
                  "Create User"
                )}
              </button>

              {selectedUserId && (
                <button
                  className="btn-secondary w-full mt-3"
                  onClick={handlDiscardEdit}
                >
                  Cancel
                </button>
              )}
            </form>
          </motion.div>

          {/* USER TABLE */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-6 border"
          >
            {/* TABS */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setActiveTab("users")}
                className={`px-5 py-2 rounded-full text-sm font-medium
        ${
          activeTab === "users"
            ? "bg-indigo-600 text-white"
            : "bg-gray-100 text-gray-600"
        }`}
              >
                All Users
              </button>

              <button
                onClick={() => setActiveTab("trips")}
                className={`px-5 py-2 rounded-full text-sm font-medium
        ${
          activeTab === "trips"
            ? "bg-indigo-600 text-white"
            : "bg-gray-100 text-gray-600"
        }`}
              >
                Upcoming Trips
              </button>
            </div>

            {activeTab === "users" ? (
              <>
                <div className="flex justify-between mb-4">
                  <div className="relative w-72">
                    <FaSearch className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      className="pl-10 input-box"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left bg-gray-50">
                      <th className="py-3">Join Date</th>
                      <th className="py-3 px-2">Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Bestaro Card</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {users?.map((u) => (
                      <motion.tr
                        key={u._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="border-b hover:bg-gray-50"
                      >
                        <td>
                          {new Date(u.createdAt).toLocaleDateString("en-GB")}
                        </td>

                        <td className="py-3 px-2">{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.phone}</td>
                        <td>{u.card_number || "nil"}</td>
                        <td className="text-center flex items-center justify-center gap-3 py-2">
                          {/* VIEW */}

                          <button
                            onClick={() =>
                              u?.role === "customer" &&
                              router.push(`/trips?user=${u._id}`)
                            }
                            disabled={u?.role !== "customer"}
                            className={`action-btn w-20 text-white py-2 rounded 
    ${
      u?.role !== "customer"
        ? "bg-gray-500 cursor-not-allowed opacity-60"
        : "bg-green-500 hover:bg-green-600"
    }`}
                          >
                            {u?.role !== "customer" ? "Admin" : "View"}
                          </button>

                          {/* EDIT */}
                          <button
                            onClick={() => handleEdit(u._id)}
                            className="action-btn bg-blue-500"
                          >
                            <FaEdit />
                          </button>

                          {/* DELETE */}
                          <button
                            onClick={() => deleteUer({ userId: u._id })}
                            className="action-btn bg-red-600"
                          >
                            <FaTrash />
                          </button>
                        </td>
                      </motion.tr>
                    ))}

                    {users?.length === 0 && (
                      <tr>
                        <td
                          colSpan="4"
                          className="py-6 text-center text-gray-500"
                        >
                          No users found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
                <div className="flex justify-between items-center mt-6">
                  <span className="text-sm text-gray-500">
                    Page {currentPage} of {totalPages}
                  </span>

                  <div className="flex gap-2">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((p) => p - 1)}
                      className="px-4 py-2 border rounded disabled:opacity-50"
                    >
                      Prev
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`px-4 py-2 border rounded
      ${
        currentPage === i + 1
          ? "bg-indigo-600 text-white border-indigo-600"
          : ""
      }
    `}
                      >
                        {i + 1}
                      </button>
                    ))}

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((p) => p + 1)}
                      className="px-4 py-2 border rounded disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between mb-4">
                  <div className="relative w-72">
                    <FaSearch className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search ..."
                      className="pl-10 input-box"
                      value={searchQueryUpcoming}
                      onChange={(e) => setSearchQueryUpcoming(e.target.value)}
                    />
                  </div>
                </div>

                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="py-3 px-2 text-center">No</th>
                      <th className="py-3 px-2 text-center">Travel Date</th>
                      <th className="text-left">Guest Name</th>
                      <th className="text-left">Destination</th>
                      <th className="text-left">sales Person</th>
                    </tr>
                  </thead>

                  <tbody>
                    {upcomingData?.map((u, index) => (
                      <motion.tr
                        key={u._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="border-b hover:bg-gray-50"
                      >
                        <td className="text-center">
                          {(currentPageUpcoming - 1) * upcomingDetails?.limit +
                            index +
                            1}
                        </td>
                        <td className="text-center">
                          {new Date(u?.travelStartDate).toLocaleDateString(
                            "en-GB"
                          )}
                        </td>

                        <td className="py-3 px-2 text-left">
                          {u?.customerName}
                        </td>
                        <td className="text-left">{u?.destination}</td>
                        <td className="text-left">{u?.salesPerson}</td>
                        <td className="text-center flex items-center justify-center gap-3 py-2">
                          {/* VIEW */}
                          {/* 
                          <button
                            onClick={() =>
                              u?.role === "customer" &&
                              router.push(`/trips?user=${u.userId}`)
                            }
                            className={`action-btn w-20 text-white py-2 rounded 
    ${"bg-green-500 hover:bg-green-600"}`}
                          >
                            {"View"}
                          </button> */}
                        </td>
                      </motion.tr>
                    ))}

                    {upcomingData?.length === 0 && (
                      <tr>
                        <td
                          colSpan="4"
                          className="py-6 text-center text-gray-500"
                        >
                          No users found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
                <div className="flex justify-between items-center mt-6">
                  <span className="text-sm text-gray-500">
                    Page {currentPageUpcoming} of {totalPagesUpcoming}
                  </span>

                  <div className="flex gap-2">
                    <button
                      disabled={currentPageUpcoming === 1}
                      onClick={() => setCurrentPageUpcoming((p) => p - 1)}
                      className="px-4 py-2 border rounded disabled:opacity-50"
                    >
                      Prev
                    </button>

                    {[...Array(totalPagesUpcoming)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPageUpcoming(i + 1)}
                        className={`px-4 py-2 border rounded
      ${
        currentPageUpcoming === i + 1
          ? "bg-indigo-600 text-white border-indigo-600"
          : ""
      }
    `}
                      >
                        {i + 1}
                      </button>
                    ))}

                    <button
                      disabled={currentPageUpcoming === totalPagesUpcoming}
                      onClick={() => setCurrentPageUpcoming((p) => p + 1)}
                      className="px-4 py-2 border rounded disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </section>
      </div>

      {/* CSS UTILITIES */}
      <style jsx>{`
        .input-box {
          width: 100%;
          padding: 10px 14px;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          outline: none;
          transition: 0.2s;
        }
        .input-box2 {
          width: 100%;
          padding: 14px;
          min-height: 110px;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          outline: none;
          transition: 0.2s;
          resize: none; /* optional */
        }

        .input-box:focus {
          border-color: #7c3aed;
          box-shadow: 0 0 0 3px #7c3aed30;
        }
        .btn-primary {
          background: linear-gradient(to right, #7c3aed, #4f46e5);
          color: white;
          padding: 10px;
          border-radius: 12px;
          font-weight: 600;
          transition: 0.2s;
        }
        .btn-secondary {
          background: linear-gradient(
            to right,
            #9ca3af,
            #6b7280
          ); /* Gray gradient */
          color: #fff;
          padding: 10px;
          border-radius: 12px;
          font-weight: 600;
          transition: 0.2s ease;
          border: none;
          cursor: pointer;
        }

        .btn-secondary:hover {
          background: linear-gradient(to right, #6b7280, #4b5563);
        }

        .btn-primary:hover {
          transform: scale(1.02);
        }
        .error {
          font-size: 12px;
          color: red;
        }
        .action-btn {
          color: white;
          padding: 8px 10px;
          border-radius: 12px;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: 0.15s;
        }
        .action-btn:hover {
          transform: scale(1.1);
        }
      `}</style>
    </main>
  );
}
