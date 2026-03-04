"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getDashboardSummary,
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
  const queryClient = useQueryClient();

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
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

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

  const {
    data: usersList,
    refetch: refetchUsers,
    isLoading: isUserLoading,
  } = getAllUsers({
    variables: { page: searchQuery ? 1 : currentPage, search: searchQuery },
  });

  const { data: dashboardSummary, isLoading: isDashboardLoading } =
    getDashboardSummary({});

  const { data: upcomingDetails, isLoading: isUpcomingLoading } =
    getUpcomingPackages({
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
      setActiveTab("users");
      await refetchUsers();
      queryClient.invalidateQueries(["dashboard-summary"]);
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: deleteUserMutation } = deleteUser({
    onSuccess: () => {
      refetchUsers();
      toast.success("User Deleted Successfully");
      resetForm();
      setActiveTab("users");
      setIsDeleteModalOpen(false);
      setUserToDelete(null);
      queryClient.invalidateQueries(["dashboard-summary"]);
    },
    onError: (error) => {
      toast.error(error?.message);
      setIsDeleteModalOpen(false);
    },
  });

  const { mutate: updateUser } = updateProfile({
    onSuccess: () => {
      toast.success("Updated successfully");
      resetForm();
      setActiveTab("users");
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
    setActiveTab("createUser");
  };

  const handlDiscardEdit = (id) => {
    setSelectedUserId(null);
    resetForm();
    setActiveTab("users");
  };

  const filteredUsers = users.filter((u) =>
    `${u?.createdAt}${u.name} ${u.email} ${u.phone}${u.card_number}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <motion.main
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="flex-1 bg-gradient-to-b from-purple-100 to-white min-h-screen text-gray-800"
    >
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
                {isDashboardLoading ? (
                  <div className="skeleton h-8 w-16"></div>
                ) : (
                  dashboardSummary?.data?.totalCustomers || 0
                )}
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
              <p className="text-gray-500 text-sm">Total Revenue (TAC)</p>
              <h2 className="text-2xl font-bold">
                {isDashboardLoading ? (
                  <div className="skeleton h-8 w-24"></div>
                ) : (
                  <>
                    ₹{" "}
                    {(
                      dashboardSummary?.data?.totalRevenue || 0
                    ).toLocaleString()}
                  </>
                )}
              </h2>
            </div>
          </motion.div>

          {/* Card: Add New User */}
          <GreetingCard />
        </div>

        {/* MAIN SECTION */}
        <section className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-xl p-6 border min-h-[500px]"
          >
            {/* TABS */}
            <div className="flex flex-wrap gap-3 mb-6 bg-gray-50/50 p-2 rounded-2xl border border-gray-100 w-fit">
              <button
                onClick={() => setActiveTab("users")}
                className={`px-6 py-4 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2
        ${
          activeTab === "users"
            ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
            : "bg-transparent text-gray-600 hover:bg-gray-100"
        }`}
              >
                <FaUsers />
                All Users
              </button>

              <button
                onClick={() => setActiveTab("createUser")}
                className={`px-6 py-4 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2
        ${
          activeTab === "createUser"
            ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
            : "bg-transparent text-gray-600 hover:bg-gray-100"
        }`}
              >
                {selectedUserId ? <FaUserEdit /> : <FaPlus />}
                {selectedUserId ? "Edit User" : "Create User"}
              </button>

              <button
                onClick={() => setActiveTab("trips")}
                className={`px-6 py-4 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2
        ${
          activeTab === "trips"
            ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
            : "bg-transparent text-gray-600 hover:bg-gray-100"
        }`}
              >
                Upcoming Trips
              </button>

              {userData?.role === "super-admin" && (
                <button
                  onClick={() =>
                    setTimeout(() => {
                      router.push("/sales-report");
                    }, 200)
                  }
                  className={`px-6 py-4 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 bg-transparent text-gray-600 hover:bg-gray-100`}
                >
                  Sales Report
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "createUser" ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-2xl mx-auto mt-4"
                >
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-800">
                      {selectedUserId ? "Edit User Profile" : "Create New User"}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                      {selectedUserId
                        ? "Update the user's details below."
                        : "Fill in the details below to add a new user to the platform."}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          placeholder="John Doe"
                          className="input-box"
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                        />
                        {errors.name && (
                          <p className="error mt-1">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="john@example.com"
                          className="input-box"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                        />
                        {errors.email && (
                          <p className="error mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number
                        </label>
                        <input
                          type="text"
                          placeholder="+1 234 567 8900"
                          className="input-box"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                        />
                        {errors.phone && (
                          <p className="error mt-1">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Bestaro Card Number
                        </label>
                        <input
                          type="text"
                          placeholder="Optional"
                          className="input-box"
                          value={form.cardNumber}
                          onChange={(e) =>
                            setForm({ ...form, cardNumber: e.target.value })
                          }
                        />
                        {errors.card && (
                          <p className="error mt-1">{errors.card}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address
                      </label>
                      <textarea
                        className="input-box2"
                        placeholder="Enter full address"
                        value={form.address}
                        onChange={(e) =>
                          setForm({ ...form, address: e.target.value })
                        }
                      />
                    </div>

                    {!selectedUserId && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Password
                        </label>
                        <div className="flex items-center w-full border border-gray-300 rounded-lg px-3 focus-within:ring-2 focus-within:ring-indigo-500 transition input-box">
                          <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            className="flex-1 py-1 focus:outline-none bg-transparent"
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
                          <p className="error mt-1">{errors.password}</p>
                        )}
                      </div>
                    )}

                    {userData?.role === "super-admin" && (
                      <div className="pt-2">
                        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                          <input
                            type="checkbox"
                            className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                            checked={form.isAdmin}
                            onChange={(e) =>
                              setForm({ ...form, isAdmin: e.target.checked })
                            }
                          />
                          <span className="font-medium">Admin Privileges</span>
                        </label>
                      </div>
                    )}

                    <div className="flex gap-4 pt-4">
                      <button
                        className="btn-primary flex-1 flex items-center justify-center py-3 text-lg"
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
                          type="button"
                          className="btn-secondary flex-1 py-3 text-lg"
                          onClick={handlDiscardEdit}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </motion.div>
              ) : activeTab === "users" ? (
                <motion.div
                  key="users-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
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
                      {isUserLoading
                        ? [...Array(5)].map((_, i) => (
                            <tr key={`skeleton-${i}`} className="border-b">
                              <td className="py-4">
                                <div className="skeleton h-4 w-20"></div>
                              </td>
                              <td className="py-4 px-2">
                                <div className="skeleton h-4 w-32"></div>
                              </td>
                              <td>
                                <div className="skeleton h-4 w-40"></div>
                              </td>
                              <td>
                                <div className="skeleton h-4 w-28"></div>
                              </td>
                              <td>
                                <div className="skeleton h-4 w-24"></div>
                              </td>
                              <td className="flex items-center justify-center gap-3 py-4">
                                <div className="skeleton h-8 w-20"></div>
                                <div className="skeleton h-8 w-8"></div>
                                <div className="skeleton h-8 w-8"></div>
                              </td>
                            </tr>
                          ))
                        : users?.map((u) => (
                            <motion.tr
                              key={u._id}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="border-b hover:bg-gray-50"
                            >
                              <td>
                                {new Date(u.createdAt).toLocaleDateString(
                                  "en-GB"
                                )}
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
                                  onClick={() => {
                                    setUserToDelete(u);
                                    setIsDeleteModalOpen(true);
                                  }}
                                  className="action-btn bg-red-600"
                                >
                                  <FaTrash />
                                </button>
                              </td>
                            </motion.tr>
                          ))}

                      {!isUserLoading && users?.length === 0 && (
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
                </motion.div>
              ) : (
                <motion.div
                  key="trips-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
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
                        <th className="text-left">Sales Person</th>
                      </tr>
                    </thead>

                    <tbody>
                      {isUpcomingLoading
                        ? [...Array(5)].map((_, i) => (
                            <tr key={`skeleton-up-${i}`} className="border-b">
                              <td className="py-4 text-center">
                                <div className="skeleton h-4 w-8 mx-auto"></div>
                              </td>
                              <td className="py-4 text-center">
                                <div className="skeleton h-4 w-24 mx-auto"></div>
                              </td>
                              <td className="py-4">
                                <div className="skeleton h-4 w-32"></div>
                              </td>
                              <td className="py-4">
                                <div className="skeleton h-4 w-28"></div>
                              </td>
                              <td className="py-4">
                                <div className="skeleton h-4 w-32"></div>
                              </td>
                            </tr>
                          ))
                        : upcomingData?.map((u, index) => (
                            <motion.tr
                              key={u._id}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="border-b hover:bg-gray-50"
                            >
                              <td className="text-center">
                                {(currentPageUpcoming - 1) *
                                  (upcomingDetails?.limit || 10) +
                                  index +
                                  1}
                              </td>
                              <td className="text-center">
                                {new Date(
                                  u?.travelStartDate
                                ).toLocaleDateString("en-GB")}
                              </td>

                              <td className="py-3 px-2 text-left">
                                {u?.customerName}
                              </td>
                              <td className="text-left">{u?.destination}</td>
                              <td className="text-left">
                                {u?.salesPerson?.toUpperCase()}
                              </td>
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

                      {!isUpcomingLoading && upcomingData?.length === 0 && (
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
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-gray-100"
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-2">
                  <FaTrash size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Confirm Delete
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Are you sure you want to delete{" "}
                  <span className="font-bold text-gray-800">
                    {userToDelete?.name}
                  </span>
                  ?
                  <br />
                  <span className="text-red-500 font-medium mt-2 block italic text-sm">
                    This will delete entire data connected with this user.
                  </span>
                </p>
                <div className="flex gap-4 w-full mt-6">
                  <button
                    onClick={() => setIsDeleteModalOpen(false)}
                    className="flex-1 py-3 px-6 rounded-2xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition-colors"
                  >
                    No, Cancel
                  </button>
                  <button
                    onClick={() =>
                      deleteUserMutation({ userId: userToDelete?._id })
                    }
                    className="flex-1 py-3 px-6 rounded-2xl bg-red-600 text-white font-semibold hover:bg-red-700 shadow-lg shadow-red-200 transition-all hover:-translate-y-1 active:translate-y-0"
                  >
                    Yes, Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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

        .skeleton {
          background: #e2e8f0;
          background-image: linear-gradient(
            90deg,
            #e2e8f0 0%,
            #f8fafc 50%,
            #e2e8f0 100%
          );
          background-size: 200% 100%;
          animation: skeleton-pulse 1.5s infinite linear;
          border-radius: 4px;
        }

        @keyframes skeleton-pulse {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
      `}</style>
    </motion.main>
  );
}
