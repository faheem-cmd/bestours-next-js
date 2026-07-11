// pages/trips.js
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { CiDiscount1 } from "react-icons/ci";
import {
  FaCheck,
  FaDownload,
  FaEdit,
  FaEnvelope,
  FaPercentage,
  FaPlane,
  FaPlus,
  FaTimes,
  FaArrowLeft,
  FaTrash,
  FaUserFriends,
  FaWallet,
} from "react-icons/fa";
import { FaSlideshare } from "react-icons/fa6";
import {
  createReferal,
  createTravelPackage,
  deletePackage,
  deleteReferral,
  getUserOffer,
  getUserPackagesById,
  getUserReferral,
  updateDiscount,
  updatePackage,
  updateReferral,
  useGetUserProfile,
  useMailInvoice,
} from "../api";
import { baseUrl } from "../api/axios";
import { queryClient } from "../api/APIProvider";

export default function TripsPage() {
  const router = useRouter();

  const searchParams = useSearchParams();
  const user = searchParams.get("user");

  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("packages"); // New state for tabs

  // Trips state
  const [trips, setTrips] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Referral Packages state
  const [referrals, setReferrals] = useState([]);
  const [editReferralIndex, setEditReferralIndex] = useState(null);

  // Offer & finances
  const [offerPercentage, setOfferPercentage] = useState("");
  const [walletAmount, setWalletAmount] = useState("");
  const [totalRevenue, setTotalRevenue] = useState(0);

  // Trip form
  const [form, setForm] = useState({
    location: "",
    startDate: "",
    endDate: "",
    persons: "",
    amount: "",
    description: "",
    duration: "",
    hotels: "",
    advanceAmount: "",
    balanceAmount: "",
    balanceCutoffDate: "",
    tac: "",
    guestId: "",
    salesPerson: "",
    numberOfRooms: "",
    typeOfGroup: "",
    transpotation: "",
    meals: "",
    leadDate: ""
  });

  // Referral form
  const [referralForm, setReferralForm] = useState({
    guestName: "",
    travelDate: "",
    package: "",
    numberOfMembers: "",
    contactNumber: "",
  });

  const {
    data: userData,
    isLoading: isUserLoading,
    isRefetching,
    isError,
  } = useGetUserProfile({});

  const {
    data: offerData,
    refetch: refetchOffer,
    status,
  } = getUserOffer({
    variables: { userId: user },
    enabled: !!user,
  });

  const { data: packageData, refetch: refetchPackage } = getUserPackagesById({
    variables: { userId: user },
    enabled: !!user,
  });
  const { data: referralData, refetch: refetchReferral } = getUserReferral({
    variables: { userId: user },
    enabled: !!user,
  });

  const { mutate: updateOffer, isPending } = updateDiscount({
    onSuccess: async (data) => {
      await refetchOffer();
      setWalletAmount("");
      setOfferPercentage("");
      toast.success(data?.message);
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: addPackage, isSuccess } = createTravelPackage({
    onSuccess: async (data) => {
      resetForm();
      await refetchOffer();
      await refetchPackage();
      queryClient.invalidateQueries({ queryKey: ["upcomingPackages"] });
      toast.success(data?.message);
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: addReferal } = createReferal({
    onSuccess: async (data) => {
      refetchReferral();
      refetchOffer();
      resetReferralForm();
      toast.success(data?.message);
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: updatePackageData } = updatePackage({
    onSuccess: () => {
      toast.success("Updated successfully");
      resetForm();
      refetchOffer();
      refetchPackage();
      setEditIndex(null);
      queryClient.invalidateQueries({ queryKey: ["upcomingPackages"] });
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: updateReferralData } = updateReferral({
    onSuccess: () => {
      toast.success("Updated successfully");
      resetReferralForm();
      refetchReferral();
      setEditReferralIndex(null);
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: mailInvoice } = useMailInvoice({
    onSuccess: (data) => {
      toast.success(data?.message);
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: deletePackageById } = deletePackage({
    onSuccess: () => {
      refetchOffer();
      refetchPackage();
      queryClient.invalidateQueries({ queryKey: ["upcomingPackages"] });
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: deleteRefer } = deleteReferral({
    onSuccess: () => {
      refetchOffer();
      refetchReferral();
    },
    onError: (error) => toast.error(error?.message),
  });

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setTimeout(() => {
      if (!token) {
        router.replace("/");
      } else {
        setLoading(false);
      }
    }, 250);
  }, [router]);

  useEffect(() => {
    if (offerData?.success) {
      setWalletAmount(offerData?.data?.offer?.addAmountToWallet);
      setOfferPercentage(offerData?.data?.offer?.offerPercentage);
    }
  }, [offerData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleReferralChange = (e) => {
    const { name, value } = e.target;
    setReferralForm((p) => ({ ...p, [name]: value }));
  };

  const validateForm = () => {
    if (!form.location.trim()) {
      toast.error("Trip location is required!");
      return false;
    }
    if (!form.duration) {
      toast.error("Duration required!");
      return false;
    }
    if (!form.persons || Number(form.persons) <= 0) {
      toast.error("Number of persons must be greater than 0!");
      return false;
    }
    if (!form.startDate) {
      toast.error("Start date is required!");
      return false;
    }
    if (!form.endDate) {
      toast.error("End date is required!");
      return false;
    }
    if (!form.amount || Number(form.amount) <= 0) {
      toast.error("Amount must be greater than 0!");
      return false;
    }
    if (!form.salesPerson) {
      toast.error("Select Sales Person");
      return false;
    }
    if (!form.tac || Number(form.tac) <= 0) {
      toast.error("TAC must be greater than 0!");
      return false;
    }
    return true;
  };

  const validateReferralForm = () => {
    if (!referralForm.guestName.trim()) {
      toast.error("Guest name is required!");
      return false;
    }
    if (!referralForm.travelDate) {
      toast.error("Travel date is required!");
      return false;
    }
    if (!referralForm.package.trim()) {
      toast.error("Package is required!");
      return false;
    }
    if (
      !referralForm.numberOfMembers ||
      Number(referralForm.numberOfMembers) <= 0
    ) {
      toast.error("Number of members must be greater than 0!");
      return false;
    }
    if (!referralForm.contactNumber.trim()) {
      toast.error("Contact number is required!");
      return false;
    }
    return true;
  };

  const handleAddTrip = () => {
    if (!validateForm()) return;
    const newTrip = { ...form };
    addPackage({
      userId: user,
      destination: newTrip?.location,
      duration: newTrip?.duration,
      hotels: newTrip?.hotels,
      numberOfMembers: newTrip?.persons,
      packageAmount: newTrip?.amount,
      advanceAmount: newTrip?.advanceAmount,
      balanceAmount: newTrip?.amount - newTrip?.advanceAmount,
      balanceCutoffDate: newTrip?.balanceCutoffDate,
      leadDate: newTrip?.leadDate,
      travelStartDate: newTrip?.startDate,
      travelEndDate: newTrip?.endDate,
      specialNote: newTrip?.description,
      tac: newTrip?.tac,
      guestId: newTrip?.guestId,
      salesPerson: newTrip?.salesPerson?.toUpperCase(),
      numberOfRooms: newTrip?.numberOfRooms,
      typeOfGroup: newTrip?.typeOfGroup,
      transpotation: newTrip?.transpotation,
      meals: newTrip?.meals,
    });
  };

  const handleAddReferral = () => {
    if (!validateReferralForm()) return;
    addReferal({
      userId: user,
      guestName: referralForm?.guestName,
      travelDate: referralForm?.travelDate,
      package: referralForm?.package,
      numberOfMembers: referralForm?.numberOfMembers,
      contactNumber: referralForm?.contactNumber,
    });
  };

  const handleEditTrip = (item, index) => {
    setEditIndex(item?._id);
    setForm({
      location: item?.destination,
      startDate: item?.travelStartDate?.split("T")[0],
      endDate: item?.travelEndDate?.split("T")[0],
      persons: item?.numberOfMembers,
      amount: item?.packageAmount,
      description: item?.specialNote,
      duration: item?.duration,
      hotels: item?.hotels,
      advanceAmount: item?.advanceAmount,
      balanceAmount:
        item?.balanceAmount || item?.packageAmount - item?.advanceAmount,
      balanceCutoffDate: item?.balanceCutoffDate?.split("T")[0],
      leadDate: item?.leadDate?.split("T")[0],
      tac: item?.tac,
      guestId: item?.guestId,
      salesPerson: item?.salesPerson?.toUpperCase() || "",
      numberOfRooms: item?.numberOfRooms,
      typeOfGroup: item?.typeOfGroup,
      transpotation: item?.transpotation,
      meals: item?.meals,
    });
    setActiveTab("packages");
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  const handleEditReferral = (item, index) => {
    setEditReferralIndex(item?._id);
    setReferralForm({
      guestName: item.guestName,
      travelDate: item.travelDate?.split("T")[0],
      package: item.package,
      numberOfMembers: item.numberOfMembers,
      contactNumber: item.contactNumber,
    });
    setActiveTab("referrals");
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  const handleUpdateTrip = () => {
    if (!validateForm()) return;
    const newTrip = { ...form };
    updatePackageData({
      id: editIndex,
      userId: user,
      destination: newTrip?.location,
      duration: newTrip?.duration,
      hotels: newTrip?.hotels,
      numberOfMembers: newTrip?.persons,
      packageAmount: newTrip?.amount,
      advanceAmount: newTrip?.advanceAmount,
      balanceAmount: newTrip?.amount - newTrip?.advanceAmount,
      tac: newTrip?.tac,
      balanceCutoffDate: newTrip?.balanceCutoffDate,
      leadDate: newTrip?.leadDate,
      travelStartDate: newTrip?.startDate,
      travelEndDate: newTrip?.endDate,
      specialNote: newTrip?.description,
      guestId: newTrip?.guestId,
      salesPerson: newTrip?.salesPerson?.toUpperCase(),
      numberOfRooms: newTrip?.numberOfRooms,
      typeOfGroup: newTrip?.typeOfGroup,
      transpotation: newTrip?.transpotation,
      meals: newTrip?.meals,
    });
  };

  const handleUpdateReferral = () => {
    if (!validateReferralForm()) return;
    updateReferralData({
      id: editReferralIndex,
      userId: user,
      guestName: referralForm?.guestName,
      travelDate: referralForm?.travelDate,
      package: referralForm?.package,
      numberOfMembers: referralForm?.numberOfMembers,
      contactNumber: referralForm?.contactNumber,
    });
  };

  const handleCancelEdit = () => {
    resetForm();
    setEditIndex(null);
  };

  const handleCancelReferralEdit = () => {
    resetReferralForm();
    setEditReferralIndex(null);
  };

  const handleDeleteTrip = (id) => {
    if (!confirm("Delete this trip?")) return;
    deletePackageById({ id: id });
  };

  const handleDeleteReferral = (index) => {
    if (!confirm("Delete this referral package?")) return;
    deleteRefer({ id: index });
  };

  const resetForm = () =>
    setForm({
      location: "",
      startDate: "",
      endDate: "",
      persons: "",
      amount: "",
      description: "",
      duration: "",
      hotels: "",
      advanceAmount: "",
      balanceAmount: "",
      balanceCutoffDate: "",
      leadDate: '',
      tac: "",
      guestId: "",
      salesPerson: "",
      numberOfRooms: "",
      typeOfGroup: "",
      transpotation: "",
      meals: "",
    });

  const resetReferralForm = () =>
    setReferralForm({
      guestName: "",
      travelDate: "",
      package: "",
      numberOfMembers: "",
      contactNumber: "",
    });

  const handleSaveOffer = () => {
    if (offerPercentage < 0 || offerPercentage > 100) {
      toast.error("Offer percentage must be between 1% and 100%");
      return;
    }
    if (!walletAmount || Number(walletAmount) < 0) {
      toast.error("Wallet add should be zero or more!");
      return;
    }
    updateOffer({
      userId: user,
      offerPercentage: offerPercentage,
      addAmountToWallet: walletAmount,
    });
  };

  const handleDownloadInvoice = (item) => {
    // toast.success("Generating Invoice Please Wait");
    // downloadInvoice({ id: item });
    window.open(`${baseUrl}api/invoice/${item}`, "_blank");
    toast.success("Downloaded Success");
  };

  const handleMailInvoices = (item) => {
    toast.success("Sending email please wait..");
    mailInvoice({ packageId: item });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-14 w-14 border-t-4 border-purple-600" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50 p-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors font-medium bg-white border border-gray-200 shadow-sm px-4 py-2 rounded-xl"
          >
            <FaArrowLeft size={16} />
            Back
          </button>
        </div>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight">
              {offerData?.data?.user?.name
                ? offerData.data.user.name.charAt(0).toUpperCase() +
                offerData.data.user.name.slice(1).toLowerCase()
                : ""}
            </h1>
            <p className="text-gray-600 mt-2">
              Bestaro Number : {offerData?.data?.user?.card_number}
            </p>
          </div>

          {/* Top small stat cards */}
          <div className="flex gap-6">
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl shadow-md px-6 py-5 flex items-center gap-4 min-w-[220px] border border-white"
            >
              <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
                <FaPlane size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-600">Total Trips</div>
                <div className="text-2xl font-bold text-gray-800">
                  {offerData?.data?.packageCount || 0}
                </div>
              </div>
            </motion.div>
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl shadow-md px-6 py-5 flex items-center gap-4 min-w-[220px] border border-white"
            >
              <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
                <FaSlideshare size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-600">Total Referral</div>
                <div className="text-2xl font-bold text-gray-800">
                  {offerData?.data?.referralCount || 0}
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl shadow-md px-6 py-5 flex items-center gap-4 min-w-[220px] border border-white"
            >
              <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
                <FaWallet size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-600">Wallet Amount</div>
                <div className="text-2xl font-bold text-gray-800">
                  ₹
                  {offerData?.data?.offer?.addAmountToWallet
                    ? Number(offerData?.data?.offer?.addAmountToWallet)
                    : 0}
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl shadow-md px-6 py-5 flex items-center gap-4 min-w-[220px] border border-white"
            >
              <div className="p-3 rounded-lg bg-green-100 text-green-600">
                <CiDiscount1 size={24} />
              </div>
              <div>
                <div className="text-sm text-gray-600">Discount Offer</div>
                <div className="text-2xl font-bold text-gray-800">
                  % {offerData?.data?.offer?.offerPercentage ?? 0}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Offer Management big gradient card */}

        {isUserLoading
          ? null
          : userData?.data?.role === "super-admin" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-purple-600 to-blue-500 text-white p-8 rounded-3xl shadow-2xl mb-8"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <FaPercentage className="text-white text-2xl" />
                  <h2 className="text-2xl font-semibold">Offer Management</h2>
                </div>
                <div className="text-sm opacity-90">
                  Promotions & wallet tools
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm">Add Amount to Wallet (₹)</label>
                  <input
                    type="number"
                    value={walletAmount}
                    onChange={(e) => setWalletAmount(e.target.value)}
                    placeholder="Wallet Amount"
                    className="mt-2 p-3 w-full rounded-lg text-gray-900"
                    min={0}
                  />
                </div>
                <div>
                  <label className="text-sm">Offer (%)</label>
                  <input
                    type="number"
                    value={offerPercentage}
                    onChange={(e) => setOfferPercentage(e.target.value)}
                    placeholder="Discont Offer"
                    className="mt-2 p-3 w-full rounded-lg text-gray-900"
                    min={0}
                  />
                </div>

                <div>
                  <label className="text-sm">
                    Total Earnings from Client
                  </label>
                  <div className="mt-2 p-3 rounded-lg bg-white/20 font-bold">{`₹${offerData?.data?.totalRevenue}`}</div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  disabled={isPending}
                  onClick={handleSaveOffer}
                  className="px-6 py-2 rounded-lg bg-white text-purple-700 font-semibold shadow hover:opacity-90"
                >
                  Save Offer
                </button>
              </div>
            </motion.div>
          )}

        {/* TABS */}
        <div className="mb-8">
          <div className="flex gap-2 border-b border-gray-200">
            <button
              onClick={() => setActiveTab("packages")}
              className={`relative px-6 py-3 font-semibold transition-colors ${activeTab === "packages"
                ? "text-indigo-600"
                : "text-gray-600 hover:text-gray-800"
                }`}
            >
              <FaPlane className="inline mr-2" />
              Create Packages
              {activeTab === "packages" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab("referrals")}
              className={`relative px-6 py-3 font-semibold transition-colors ${activeTab === "referrals"
                ? "text-indigo-600"
                : "text-gray-600 hover:text-gray-800"
                }`}
            >
              <FaUserFriends className="inline mr-2" />
              Create Referrals
              {activeTab === "referrals" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-600"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab("addedPackages")}
              className={`relative px-6 py-3 font-semibold transition-colors ${activeTab === "addedPackages"
                ? "text-indigo-600"
                : "text-gray-600 hover:text-gray-800"
                }`}
            >
              <FaSlideshare className="inline mr-2" />
              Added Packages
              {activeTab === "addedPackages" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab("addedReferrals")}
              className={`relative px-6 py-3 font-semibold transition-colors ${activeTab === "addedReferrals"
                ? "text-indigo-600"
                : "text-gray-600 hover:text-gray-800"
                }`}
            >
              <FaUserFriends className="inline mr-2" />
              Added Referrals
              {activeTab === "addedReferrals" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-600"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          </div>
        </div>

        {/* TAB CONTENT */}
        <AnimatePresence mode="wait">
          {activeTab === "packages" && (
            <motion.div
              key="packages"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Add New Trip card */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-md p-8 mb-8 border"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-semibold">Add New Package</h3>
                  <div className="text-sm text-gray-500">
                    Create quick booking
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-m text-gray-700">
                      Destination *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="Enter Destination Name"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">
                      Package duration *
                    </label>
                    <input
                      type="text"
                      name="duration"
                      value={form.duration}
                      onChange={handleChange}
                      placeholder="Duration in number of days"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">Hotels</label>
                    <input
                      type="text"
                      name="hotels"
                      value={form.hotels}
                      onChange={handleChange}
                      placeholder="Hotel Name"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>

                  <div>
                    <label className="text-m text-gray-700">
                      Number of members *
                    </label>
                    <input
                      type="text"
                      name="persons"
                      value={form.persons}
                      onChange={handleChange}
                      placeholder="Number Of Members"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">
                      Travel start date *
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>

                  <div>
                    <label className="text-m text-gray-700">
                      Travel end Date *
                    </label>
                    <input
                      type="date"
                      name="endDate"
                      value={form.endDate}
                      onChange={handleChange}
                      min={form.startDate}
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">Guest Id</label>
                    <input
                      type="text"
                      name="guestId"
                      value={form.guestId}
                      onChange={handleChange}
                      placeholder="Guest Id"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">
                      Type Of Group
                    </label>
                    <input
                      type="text"
                      name="typeOfGroup"
                      value={form.typeOfGroup}
                      onChange={handleChange}
                      placeholder="Type Of Group"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">
                      Number of rooms
                    </label>
                    <input
                      type="number"
                      name="numberOfRooms"
                      value={form.numberOfRooms}
                      onChange={handleChange}
                      placeholder="1"
                      className="mt-2 p-3 border rounded-lg w-full"
                      min={1}
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">
                      Transpotation
                    </label>
                    <input
                      type="text"
                      name="transpotation"
                      value={form.transpotation}
                      onChange={handleChange}
                      placeholder="Transpotation"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">Meals</label>
                    <input
                      type="text"
                      name="meals"
                      value={form.meals}
                      onChange={handleChange}
                      placeholder="Meals"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  {/* <div>
                    <label className="text-m text-gray-700">Sales Person</label>
                    <input
                      type="text"
                      name="salesPerson"
                      value={form.salesPerson}
                      onChange={handleChange}
                      placeholder="Sales Person"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div> */}
                  <div>
                    <label className="text-m text-gray-700">Sales Person</label>
                    <select
                      name="salesPerson"
                      value={form.salesPerson}
                      onChange={(e) =>
                        handleChange({
                          target: {
                            name: "salesPerson",
                            value: e.target.value.toUpperCase(),
                          },
                        })
                      }
                      className="mt-2 p-3 border rounded-lg w-full"
                    >
                      <option value="">Select Sales Person</option>
                      <option value="AMAL">Amal</option>
                      <option value="SAFEER">Safeer</option>
                      <option value="SAVAF">Savaf</option>
                      <option value="ANAGHA">Anagha</option>
                      <option value="ANJANA">Anjana</option>

                    </select>
                  </div>
                  <div>
                    <label className="text-m text-gray-700">
                      Package amount (₹) *
                    </label>
                    <input
                      type="text"
                      name="amount"
                      value={form.amount}
                      onChange={handleChange}
                      placeholder="Enter amount"
                      className="mt-2 p-3 border rounded-lg w-full"
                      min={1}
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">
                      Advance / Paid amount (₹) *
                    </label>
                    <input
                      type="text"
                      name="advanceAmount"
                      value={form.advanceAmount}
                      onChange={handleChange}
                      placeholder="Enter amount"
                      className="mt-2 p-3 border rounded-lg w-full"
                      min={1}
                    />
                  </div>

                  <div>
                    <label className="text-m text-gray-700">
                      Balance amount (₹) *
                    </label>
                    <input
                      type="text"
                      name="balanceAmount"
                      value={form.amount - form.advanceAmount}
                      onChange={handleChange}
                      placeholder="Enter amount"
                      className="mt-2 p-3 border rounded-lg w-full"
                      min={1}
                      disabled={true}
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">TAC (₹) *</label>
                    <input
                      type="text"
                      name="tac"
                      value={form.tac}
                      onChange={handleChange}
                      placeholder="Enter amount"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">
                      Balance cut-off date
                    </label>
                    <input
                      type="date"
                      name="balanceCutoffDate"
                      value={form.balanceCutoffDate}
                      onChange={handleChange}
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  <div>
                    <label className="text-m text-gray-700">
                      Lead Date
                    </label>
                    <input
                      type="date"
                      name="leadDate"
                      value={form.leadDate}
                      onChange={handleChange}
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-m text-gray-700">Special note</label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Add package session"
                      className="mt-2 p-3 border rounded-lg w-full"
                      rows={3}
                    />
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  {editIndex === null ? (
                    <button
                      onClick={handleAddTrip}
                      className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700"
                    >
                      <FaPlus className="inline mr-2" /> Add Package
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleUpdateTrip}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700"
                      >
                        <FaCheck className="inline mr-2" /> Update Package
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg shadow hover:bg-gray-400"
                      >
                        <FaTimes className="inline mr-2" /> Cancel
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === "referrals" && (
            <motion.div
              key="referrals"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Referral Packages Section */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-md p-8 mb-8 border"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <FaUserFriends className="inline mr-2" />
                    <h3 className="text-2xl font-semibold">
                      Referral Packages
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-m text-gray-700">Guest Name *</label>
                    <input
                      type="text"
                      name="guestName"
                      value={referralForm.guestName}
                      onChange={handleReferralChange}
                      placeholder="Enter guest name"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>

                  <div>
                    <label className="text-m text-gray-700">
                      Travel Date *
                    </label>
                    <input
                      type="date"
                      name="travelDate"
                      value={referralForm.travelDate}
                      onChange={handleReferralChange}
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>

                  <div>
                    <label className="text-m text-gray-700">Package *</label>
                    <input
                      type="text"
                      name="package"
                      value={referralForm.package}
                      onChange={handleReferralChange}
                      placeholder="Enter package name"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>

                  <div>
                    <label className="text-m text-gray-700">
                      Number of Members *
                    </label>
                    <input
                      type="number"
                      name="numberOfMembers"
                      value={referralForm.numberOfMembers}
                      onChange={handleReferralChange}
                      placeholder="1"
                      className="mt-2 p-3 border rounded-lg w-full"
                      min={1}
                    />
                  </div>

                  <div>
                    <label className="text-m text-gray-700">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      name="contactNumber"
                      value={referralForm.contactNumber}
                      onChange={handleReferralChange}
                      placeholder="Enter contact number"
                      className="mt-2 p-3 border rounded-lg w-full"
                    />
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  {editReferralIndex === null ? (
                    <button
                      onClick={handleAddReferral}
                      className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700"
                    >
                      <FaPlus className="inline mr-2" /> Add Referral
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleUpdateReferral}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700"
                      >
                        <FaCheck className="inline mr-2" /> Update Referral
                      </button>
                      <button
                        onClick={handleCancelReferralEdit}
                        className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg shadow hover:bg-gray-400"
                      >
                        <FaTimes className="inline mr-2" /> Cancel
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === "addedPackages" && (
            <motion.div
              key="addedPackages"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="mb-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                    <FaSlideshare className="text-indigo-600" />
                    Added Packages
                  </h3>
                  <p className="text-gray-500 mt-2">
                    Manage and view all your created travel packages easily
                  </p>
                </div>
              </div>

              {packageData?.data?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
                  <AnimatePresence>
                    {packageData?.data?.map((trip, index) => (
                      <motion.div
                        key={trip._id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="rounded-2xl shadow-lg overflow-hidden border bg-white hover:shadow-xl transition-all duration-300"
                      >
                        {/* Gradient Header */}
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-4">
                          <h3 className="text-2xl font-bold text-white capitalize">
                            {trip?.destination}
                          </h3>
                        </div>

                        {/* Content */}
                        <div className="p-5 space-y-4">
                          {/* Two Column Details */}
                          <div className="grid grid-cols-2 gap-3 text-sm text-gray-700">
                            <p>
                              <strong>Hotel:</strong> {trip?.hotels}
                            </p>
                            <p>
                              <strong>Duration:</strong> {trip?.duration}
                            </p>

                            <p>
                              <strong>Start Date:</strong>{" "}
                              {trip?.travelStartDate
                                ? new Date(
                                  trip.travelStartDate
                                ).toLocaleDateString("en-GB")
                                : ""}
                            </p>

                            <p>
                              <strong>End Date:</strong>{" "}
                              {trip?.travelEndDate
                                ? new Date(
                                  trip.travelEndDate
                                ).toLocaleDateString("en-GB")
                                : ""}
                            </p>

                            <p>
                              <strong>Persons:</strong> {trip?.numberOfMembers}
                            </p>
                            <p>
                              <strong>Type of group:</strong>{" "}
                              {trip?.typeOfGroup}
                            </p>
                            <p>
                              <strong>Number Of Rooms:</strong>{" "}
                              {trip?.numberOfRooms}
                            </p>
                            <p>
                              <strong>Guest Id:</strong> {trip?.guestId}
                            </p>
                            <p>
                              <strong>Transportation:</strong>{" "}
                              {trip?.transpotation}
                            </p>
                            <p>
                              <strong>Meals:</strong> {trip?.meals}
                            </p>
                            <p>
                              <strong>Sales Person:</strong>{" "}
                              {trip?.salesPerson?.toUpperCase()}
                            </p>

                            <p>
                              <strong>Balance Cutoff:</strong>{" "}
                              {trip?.balanceCutoffDate
                                ? new Date(
                                  trip.balanceCutoffDate
                                ).toLocaleDateString("en-GB")
                                : "nil"}
                            </p>
                            <p>
                              <strong>Lead Date:</strong>{" "}
                              {trip?.leadDate
                                ? new Date(
                                  trip.leadDate
                                ).toLocaleDateString("en-GB")
                                : "nil"}
                            </p>
                          </div>

                          {/* Amount Section */}
                          <div className="bg-gray-50 rounded-xl p-4 border text-sm text-gray-800 space-y-2">
                            <p>
                              <strong>Total Amount:</strong> ₹
                              {trip?.packageAmount}
                            </p>
                            <p>
                              <strong>Advance:</strong> ₹
                              {trip?.advanceAmount ?? "nil"}
                            </p>
                            <p>
                              <strong>Balance:</strong> ₹
                              {trip?.balanceAmount ?? "nil"}
                            </p>
                            <p>
                              <strong>TAC:</strong> ₹{trip?.tac ?? "nil"}
                            </p>
                          </div>
                          {/* Special Note */}
                          <p className="text-gray-600 text-sm">
                            <strong>Special Note:</strong>{" "}
                            {trip?.specialNote ?? "nil"}
                          </p>
                          {/* Invoice Buttons */}
                          <div
                            style={{
                              display: "flex",
                              gap: 16,
                              marginTop: 20,
                              marginBottom: 20,
                            }}
                          >
                            <button
                              onClick={() => handleDownloadInvoice(trip?._id)}
                              style={{
                                flex: 1,
                                height: 38,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 8,
                                borderRadius: 999,
                                border: "1px solid #d1d5db",
                                background: "#fff",
                                color: "#374151",
                                fontSize: 14,
                                fontWeight: 500,
                                boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                                cursor: "pointer",
                              }}
                            >
                              <FaDownload size={16} />
                              Download Invoice
                            </button>

                            <button
                              onClick={() => handleMailInvoices(trip?._id)}
                              style={{
                                flex: 1,
                                height: 38,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 8,
                                borderRadius: 999,
                                border: "none",
                                background:
                                  "linear-gradient(90deg, #3b82f6, #6366f1)",
                                color: "#fff",
                                fontSize: 14,
                                fontWeight: 500,
                                boxShadow: "0 4px 10px rgba(59,130,246,0.35)",
                                cursor: "pointer",
                              }}
                            >
                              <FaEnvelope size={16} />
                              Mail Invoice
                            </button>
                          </div>

                          {/* Actions */}
                          <div className="flex justify-end gap-8 pt-3">
                            <button
                              onClick={() => handleDeleteTrip(trip?._id)}
                              className="text-red-600 hover:text-red-800 transition"
                              title="Delete"
                            >
                              <FaTrash size={18} />
                            </button>

                            <button
                              onClick={() => handleEditTrip(trip, index)}
                              className="text-blue-600 hover:text-blue-800 transition"
                              title="Edit"
                            >
                              <FaEdit size={20} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-16 text-center flex flex-col items-center justify-center">
                  <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                    <FaPlane className="text-indigo-300 text-5xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    No Packages Found
                  </h3>
                  <p className="text-gray-500 mt-3 max-w-sm mx-auto text-lg leading-relaxed">
                    You haven't added any packages yet. Go back to the Packages
                    tab to create your first booking.
                  </p>
                  <button
                    onClick={() => setActiveTab("packages")}
                    className="mt-8 bg-indigo-50 text-indigo-700 px-8 py-3 rounded-xl font-bold hover:bg-indigo-100 transition-colors focus:ring-4 focus:ring-indigo-100 active:scale-[0.98]"
                  >
                    Go to Add Package
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "addedReferrals" && (
            <motion.div
              key="addedReferrals"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="mb-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                    <FaUserFriends className="text-indigo-600" />
                    Added Referrals
                  </h3>
                  <p className="text-gray-500 mt-2">
                    Manage and view all your created referrals
                  </p>
                </div>
              </div>

              {referralData?.data?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AnimatePresence>
                    {referralData?.data?.map((referral, index) => (
                      <motion.div
                        key={referral._id || index}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="rounded-2xl shadow-lg overflow-hidden border bg-white hover:shadow-xl transition-all duration-300"
                      >
                        {/* Gradient Header */}
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-4">
                          <h3 className="text-2xl font-bold text-white capitalize">
                            {referral.guestName}
                          </h3>
                        </div>

                        {/* Content */}
                        <div className="p-5 space-y-3">
                          <div className="text-sm text-gray-700 space-y-2">
                            <p>
                              <strong>Package:</strong> {referral.package}
                            </p>
                            <p>
                              <strong>Travel Date:</strong>{" "}
                              {new Date(referral.travelDate).toLocaleDateString(
                                "en-GB"
                              )}
                            </p>
                            <p>
                              <strong>Members:</strong>{" "}
                              {referral.numberOfMembers}
                            </p>
                            <p>
                              <strong>Contact:</strong> {referral.contactNumber}
                            </p>
                          </div>

                          {/* Actions */}
                          <div className="flex justify-end gap-3 pt-3 border-t">
                            <button
                              onClick={() =>
                                handleDeleteReferral(referral?._id)
                              }
                              className="text-red-600 hover:text-red-800 transition"
                              title="Delete"
                            >
                              <FaTrash size={18} />
                            </button>
                            <div style={{ width: 5 }} />
                            <button
                              onClick={() =>
                                handleEditReferral(referral, index)
                              }
                              className="text-blue-600 hover:text-blue-800 transition"
                              title="Edit"
                            >
                              <FaEdit size={20} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-16 text-center flex flex-col items-center justify-center">
                  <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                    <FaUserFriends className="text-indigo-300 text-5xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    No Referrals Found
                  </h3>
                  <p className="text-gray-500 mt-3 max-w-sm mx-auto text-lg leading-relaxed">
                    You haven't added any referrals yet. Go back to the
                    Referrals tab to create your first referral.
                  </p>
                  <button
                    onClick={() => setActiveTab("referrals")}
                    className="mt-8 bg-indigo-50 text-indigo-700 px-8 py-3 rounded-xl font-bold hover:bg-indigo-100 transition-colors focus:ring-4 focus:ring-indigo-100 active:scale-[0.98]"
                  >
                    Go to Add Referral
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
