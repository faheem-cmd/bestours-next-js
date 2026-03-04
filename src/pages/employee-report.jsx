"use client";
import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  getEmployeeSummaryReport,
  getEmployeeMonthlyDetails,
  useGetUserProfile,
} from "../api";
import {
  FaArrowLeft,
  FaUsers,
  FaRupeeSign,
  FaPlane,
  FaChartBar,
  FaCalendarAlt,
  FaChevronDown,
  FaSearch,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
  FaUserTie,
  FaTrophy,
  FaMedal,
  FaStar,
  FaPhoneAlt,
  FaEnvelope,
  FaCalendarCheck,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";
import { CiBadgeDollar } from "react-icons/ci";

// ─── Employee Data ───────────────────────────────────────────────────────────
const employeesData = [
  {
    id: "EMP001",
    name: "Arjun Menon",
    role: "Senior Travel Consultant",
    email: "arjun.menon@bestours.com",
    phone: "9876543210",
    avatar: "AM",
    avatarColor: "#6C5CE7",
    joinDate: "15/06/2023",
    sales: [
      {
        bookingId: "BES25001",
        customer: "Rahul Sharma",
        destination: "Goa",
        amount: 12500,
        date: "05/01/2026",
        month: "January",
        status: "Completed",
      },
      {
        bookingId: "BES25010",
        customer: "Priya Nair",
        destination: "Munnar",
        amount: 18700,
        date: "14/01/2026",
        month: "January",
        status: "Completed",
      },
      {
        bookingId: "BES25177",
        customer: "Saumya Thaiparambil",
        destination: "Munnar",
        amount: 18200,
        date: "12/02/2026",
        month: "February",
        status: "Completed",
      },
      {
        bookingId: "BES25186",
        customer: "Mahesh Manoj",
        destination: "Alleppey",
        amount: 19500,
        date: "21/02/2026",
        month: "February",
        status: "Upcoming",
      },
      {
        bookingId: "BES25201",
        customer: "Deepa Krishnan",
        destination: "Jaipur",
        amount: 22400,
        date: "08/03/2026",
        month: "March",
        status: "Upcoming",
      },
      {
        bookingId: "BES25204",
        customer: "Ajeesh Nair",
        destination: "Pushkar",
        amount: 14200,
        date: "25/03/2026",
        month: "March",
        status: "Upcoming",
      },
    ],
  },
  {
    id: "EMP002",
    name: "Sneha Krishnaswamy",
    role: "Travel Consultant",
    email: "sneha.k@bestours.com",
    phone: "9812345678",
    avatar: "SK",
    avatarColor: "#00B894",
    joinDate: "03/09/2023",
    sales: [
      {
        bookingId: "BES25002",
        customer: "Ankit Verma",
        destination: "Rajasthan",
        amount: 15900,
        date: "18/01/2026",
        month: "January",
        status: "Completed",
      },
      {
        bookingId: "BES25006",
        customer: "Sneha Iyer",
        destination: "Coorg",
        amount: 9500,
        date: "24/01/2026",
        month: "January",
        status: "Completed",
      },
      {
        bookingId: "BES2500001",
        customer: "Amal Nadh",
        destination: "Wayanad",
        amount: 14700,
        date: "19/02/2026",
        month: "February",
        status: "Completed",
      },
      {
        bookingId: "BES25173",
        customer: "Sangeetha Kattayil",
        destination: "Kochi",
        amount: 11300,
        date: "22/02/2026",
        month: "February",
        status: "Completed",
      },
      {
        bookingId: "BES25202",
        customer: "Suresh Kumar",
        destination: "Udaipur",
        amount: 18700,
        date: "15/03/2026",
        month: "March",
        status: "Upcoming",
      },
    ],
  },
  {
    id: "EMP003",
    name: "Rohan Pillai",
    role: "Junior Consultant",
    email: "rohan.pillai@bestours.com",
    phone: "9745612380",
    avatar: "RP",
    avatarColor: "#0984E3",
    joinDate: "20/01/2024",
    sales: [
      {
        bookingId: "BES25003",
        customer: "Divya Menon",
        destination: "Goa",
        amount: 11200,
        date: "20/01/2026",
        month: "January",
        status: "Completed",
      },
      {
        bookingId: "BES25007",
        customer: "Arun Thomas",
        destination: "Munnar",
        amount: 13400,
        date: "26/01/2026",
        month: "January",
        status: "Completed",
      },
      {
        bookingId: "BES25183",
        customer: "Irshad Rahman",
        destination: "Thrissur",
        amount: 16900,
        date: "25/02/2026",
        month: "February",
        status: "Upcoming",
      },
      {
        bookingId: "BES25203",
        customer: "Meena Pillai",
        destination: "Jodhpur",
        amount: 20700,
        date: "22/03/2026",
        month: "March",
        status: "Upcoming",
      },
    ],
  },
  {
    id: "EMP004",
    name: "Fathima Noushad",
    role: "Senior Travel Consultant",
    email: "fathima.n@bestours.com",
    phone: "9632587410",
    avatar: "FN",
    avatarColor: "#e17055",
    joinDate: "11/03/2023",
    sales: [
      {
        bookingId: "BES25004",
        customer: "Ravi Pillai",
        destination: "Ooty",
        amount: 8700,
        date: "22/01/2026",
        month: "January",
        status: "Completed",
      },
      {
        bookingId: "BES25008",
        customer: "Kavya Suresh",
        destination: "Mysore",
        amount: 7600,
        date: "28/01/2026",
        month: "January",
        status: "Completed",
      },
      {
        bookingId: "BES25189",
        customer: "Joshy George",
        destination: "Trivandrum",
        amount: 12800,
        date: "27/02/2026",
        month: "February",
        status: "Upcoming",
      },
      {
        bookingId: "BES25205",
        customer: "Reshma Babu",
        destination: "Jaisalmer",
        amount: 16100,
        date: "28/03/2026",
        month: "March",
        status: "Upcoming",
      },
    ],
  },
  {
    id: "EMP005",
    name: "Vishnu Subramaniam",
    role: "Travel Consultant",
    email: "vishnu.s@bestours.com",
    phone: "8765432109",
    avatar: "VS",
    avatarColor: "#fd79a8",
    joinDate: "07/07/2024",
    sales: [
      {
        bookingId: "BES25005",
        customer: "Priya Menon",
        destination: "Coorg",
        amount: 9800,
        date: "23/01/2026",
        month: "January",
        status: "Completed",
      },
      {
        bookingId: "BES25009",
        customer: "Deepu Rajan",
        destination: "Wayanad",
        amount: 10500,
        date: "29/01/2026",
        month: "January",
        status: "Completed",
      },
    ],
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const ROWS_PER_PAGE = 10;

function totalRevenue(emp) {
  return emp.sales.reduce((s, b) => s + b.amount, 0);
}

function rankBadge(rank) {
  if (rank === 1)
    return { icon: <FaTrophy />, color: "#f9ca24", label: "Top Performer" };
  if (rank === 2)
    return { icon: <FaMedal />, color: "#b2bec3", label: "2nd Place" };
  if (rank === 3)
    return { icon: <FaStar />, color: "#e17055", label: "3rd Place" };
  return null;
}

// Sort employees by revenue descending
const ranked = [...employeesData].sort(
  (a, b) => totalRevenue(b) - totalRevenue(a)
);

// ─── Pagination Component ─────────────────────────────────────────────────────
function Pagination({ total, current, onChange }) {
  const totalPages = Math.ceil(total / ROWS_PER_PAGE) || 1;

  const getPages = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (current > 3) pages.push("...");
      for (
        let i = Math.max(2, current - 1);
        i <= Math.min(totalPages - 1, current + 1);
        i++
      )
        pages.push(i);
      if (current < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div style={pg.wrap}>
      <span style={pg.info}>
        Showing <b>{total === 0 ? 0 : (current - 1) * ROWS_PER_PAGE + 1}</b>–
        <b>{Math.min(current * ROWS_PER_PAGE, total)}</b> of <b>{total}</b>{" "}
        entries
      </span>
      <div style={pg.controls}>
        <button
          style={{ ...pg.btn, ...(current === 1 ? pg.disabled : pg.nav) }}
          onClick={() => onChange(1)}
          disabled={current === 1}
        >
          <FaAngleDoubleLeft size={10} />
        </button>
        <button
          style={{ ...pg.btn, ...(current === 1 ? pg.disabled : pg.nav) }}
          onClick={() => onChange(current - 1)}
          disabled={current === 1}
        >
          <FaChevronLeft size={10} />
        </button>
        {getPages().map((p, i) =>
          p === "..." ? (
            <span key={`e${i}`} style={pg.ellipsis}>
              …
            </span>
          ) : (
            <button
              key={p}
              style={{ ...pg.btn, ...(p === current ? pg.active : {}) }}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          )
        )}
        <button
          style={{
            ...pg.btn,
            ...(current === totalPages ? pg.disabled : pg.nav),
          }}
          onClick={() => onChange(current + 1)}
          disabled={current === totalPages}
        >
          <FaChevronRight size={10} />
        </button>
        <button
          style={{
            ...pg.btn,
            ...(current === totalPages ? pg.disabled : pg.nav),
          }}
          onClick={() => onChange(totalPages)}
          disabled={current === totalPages}
        >
          <FaAngleDoubleRight size={10} />
        </button>
      </div>
    </div>
  );
}

// ─── Employee Detail View ─────────────────────────────────────────────────────
const MONTHS_LIST = [
  { label: "All", num: "" },
  { label: "January", num: "01" },
  { label: "February", num: "02" },
  { label: "March", num: "03" },
  { label: "April", num: "04" },
  { label: "May", num: "05" },
  { label: "June", num: "06" },
  { label: "July", num: "07" },
  { label: "August", num: "08" },
  { label: "September", num: "09" },
  { label: "October", num: "10" },
  { label: "November", num: "11" },
  { label: "December", num: "12" },
];

function EmployeeDetail({ emp, onBack }) {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(0); // "All" by default
  const [page, setPage] = useState(1);

  const years = Array.from(
    { length: currentYear - 2024 + 1 },
    (_, i) => currentYear - i
  );
  const selectedMonth = MONTHS_LIST[selectedMonthIdx];

  const isAll = selectedMonth.num === "";

  const { data: detailData, isLoading: isLoadingDetail } =
    getEmployeeMonthlyDetails({
      variables: {
        salesPerson: emp.salesPerson,
        ...(isAll ? {} : { year: selectedYear, month: selectedMonth.num }),
        page,
        limit: 10,
      },
    });

  const summary = detailData?.summary || {};
  const stats = {
    trips: isAll ? summary.totalTrips : summary.monthlyTrips,
    sales: isAll ? summary.totalPackageAmount : summary.monthlyPackageAmount,
    tac: isAll ? summary.totalTAC : summary.monthlyTAC,
  };

  const paginatedBookings = detailData?.data || [];
  const totalItems = stats.trips || 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      style={s.detailPage}
    >
      {/* Detail Header */}
      <div style={s.detailTopBar}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button style={s.backBtn} onClick={onBack}>
            <FaArrowLeft style={{ marginRight: 8 }} /> Back
          </button>
          <span style={s.breadcrumb}>Employee Reports › {emp.salesPerson}</span>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#f0edff",
              padding: "6px 12px",
              borderRadius: 10,
              border: "1.5px solid #d8d3f7",
            }}
          >
            <FaCalendarAlt
              style={{ color: "#6C5CE7", marginRight: 8, fontSize: 13 }}
            />
            <select
              value={selectedYear}
              onChange={(e) => {
                setSelectedYear(Number(e.target.value));
                setPage(1);
              }}
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                fontWeight: 700,
                color: "#6C5CE7",
                cursor: "pointer",
              }}
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Profile Header Card */}
      <div style={s.profileCard}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ ...s.avatar, background: "#6C5CE7", fontSize: 28 }}>
            {emp.salesPerson
              ?.split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase() || "??"}
          </div>
          <div>
            <h2 style={s.profileName}>{emp.salesPerson?.toUpperCase()}</h2>
            <p style={s.profileRole}>Sales Representative</p>
          </div>
        </div>

        <div style={s.kpiRow}>
          {[
            {
              icon: <CiBadgeDollar />,
              label: isAll ? "Total Package Amount" : "Monthly Package Amount",
              value: isLoadingDetail
                ? "..."
                : `₹ ${(stats.sales || 0).toLocaleString()}`,
              bg: "#f0edff",
              col: "#6C5CE7",
            },
            {
              icon: <CiBadgeDollar />,
              label: isAll ? "Total TAC" : "Monthly TAC",
              value: isLoadingDetail
                ? "..."
                : `₹ ${(stats.tac || 0).toLocaleString()}`,
              bg: "#e0f7f0",
              col: "#00B894",
            },
            {
              icon: <FaPlane />,
              label: isAll ? "Total Trips" : "Monthly Trips",
              value: isLoadingDetail ? "..." : stats.trips || 0,
              bg: "#e3f2fd",
              col: "#0984E3",
            },
          ].map((k, i) => (
            <div key={i} style={{ ...s.kpiChip, background: k.bg }}>
              <span style={{ color: k.col, fontSize: 18, marginRight: 8 }}>
                {k.icon}
              </span>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 10,
                    color: "#999",
                    fontWeight: 700,
                    textTransform: "uppercase",
                  }}
                >
                  {k.label}
                </div>
                {isLoadingDetail ? (
                  <div className="skeleton h-6 w-24 opacity-20 mt-1"></div>
                ) : (
                  <div style={{ fontSize: 20, fontWeight: 800, color: k.col }}>
                    {k.value}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Filter Bar */}
      <div style={{ ...s.tableCard, padding: "12px 24px", marginBottom: 16 }}>
        <div style={{ ...s.filterRow, overflowX: "auto" }}>
          {MONTHS_LIST.map((m, i) => (
            <button
              key={m.num}
              style={{
                ...s.filterBtn,
                ...(selectedMonthIdx === i ? s.filterBtnActive : {}),
                minWidth: "100px",
              }}
              onClick={() => {
                setSelectedMonthIdx(i);
                setPage(1);
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings Table */}
      <div style={s.tableCard}>
        <div style={s.tableHeader}>
          <h3 style={s.tableTitle}>
            Bookings breakdown for{" "}
            {isAll
              ? `${selectedYear} (All Months)`
              : `${selectedMonth.label} ${selectedYear}`}
          </h3>
        </div>

        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr>
                {[
                  "#",
                  "Date",
                  "Guest Name",
                  "Destination",
                  "Amount",
                  "TAC",
                ].map((h) => (
                  <th key={h} style={s.th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoadingDetail ? (
                [...Array(3)].map((_, i) => (
                  <tr key={i}>
                    <td colSpan={6} style={{ padding: 20 }}>
                      <div className="skeleton h-8 w-full opacity-20"></div>
                    </td>
                  </tr>
                ))
              ) : paginatedBookings.length > 0 ? (
                paginatedBookings.map((b, i) => (
                  <tr key={i} style={i % 2 === 0 ? s.trEven : {}}>
                    <td style={{ ...s.td, color: "#adb5bd", width: 40 }}>
                      {(page - 1) * 10 + i + 1}
                    </td>
                    <td style={s.td}>
                      {new Date(b.travelStartDate).toLocaleDateString("en-GB")}
                    </td>
                    <td style={{ ...s.td, fontWeight: 600 }}>{b.guestName}</td>
                    <td style={s.td}>{b.destination}</td>
                    <td style={{ ...s.td, fontWeight: 700, color: "#0984E3" }}>
                      ₹ {b.packageAmount.toLocaleString()}
                    </td>
                    <td style={{ ...s.td, fontWeight: 700, color: "#6C5CE7" }}>
                      ₹ {b.tac.toLocaleString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      ...s.td,
                      textAlign: "center",
                      color: "#adb5bd",
                      padding: "40px 0",
                    }}
                  >
                    No bookings found for this period.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalItems > 0 && (
          <Pagination total={totalItems} current={page} onChange={setPage} />
        )}
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function SalesByEmployee() {
  const router = useRouter();
  const { data: userData, isLoading: isUserLoading } = useGetUserProfile({});

  useEffect(() => {
    const token =
      typeof window !== "undefined" && localStorage.getItem("authToken");
    if (!token && !isUserLoading) {
      router.replace("/");
    }
  }, [router, isUserLoading]);

  useEffect(() => {
    if (!isUserLoading && userData) {
      if (userData?.data?.role !== "super-admin") {
        router.replace("/");
      }
    }
  }, [userData, isUserLoading, router]);

  if (isUserLoading || !userData || userData?.data?.role !== "super-admin") {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          background: "#f0f2f8",
        }}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium">Checking permissions...</p>
        </div>
      </div>
    );
  }

  return <EmployeeReportContent userData={userData} />;
}

function EmployeeReportContent({ userData }) {
  const currentYear = new Date().getFullYear();
  const router = useRouter();
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [search, setSearch] = useState("");

  const { data: reportResponse, isLoading: isReportLoading } =
    getEmployeeSummaryReport({});

  const employeesDataFromApi = useMemo(() => {
    return reportResponse?.data || [];
  }, [reportResponse]);

  const filtered = employeesDataFromApi.filter((e) =>
    e.salesPerson?.toLowerCase().includes(search.toLowerCase())
  );

  const selectedRank = selectedEmp
    ? employeesDataFromApi.findIndex((e) => e.email === selectedEmp.email) + 1
    : null;

  const totalTACSum = useMemo(() => {
    return employeesDataFromApi.reduce(
      (sum, e) => sum + (Number(e.totalTAC) || 0),
      0
    );
  }, [employeesDataFromApi]);

  const totalPackageSum = useMemo(() => {
    return employeesDataFromApi.reduce(
      (sum, e) => sum + (Number(e.totalSales) || 0),
      0
    );
  }, [employeesDataFromApi]);

  if (selectedEmp) {
    return (
      <EmployeeDetail
        emp={selectedEmp}
        rank={selectedRank}
        onBack={() => setSelectedEmp(null)}
      />
    );
  }

  const totalRev = employeesData.reduce((a, e) => a + totalRevenue(e), 0);
  const totalSales = employeesData.reduce((a, e) => a + e.sales.length, 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      style={s.page}
    >
      {/* Header */}
      <div style={s.header}>
        <div style={s.headerLeft}>
          <button style={s.backBtn} onClick={() => window.history.back()}>
            <FaArrowLeft style={{ marginRight: 8 }} /> Back
          </button>
          <div className="flex items-center">
            <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
            <div style={{ width: 30, height: 60 }}></div>
          </div>
        </div>
        <div style={s.headerTitle}>
          <FaUserTie style={{ color: "#6C5CE7", marginRight: 10 }} />
          Sales by Employee — {currentYear}
        </div>
        <div style={s.headerSub}>
          <FaUsers style={{ marginRight: 6, opacity: 0.5 }} />
          {isReportLoading
            ? "..."
            : reportResponse?.totalEmployees ||
              employeesDataFromApi.length}{" "}
          Employees
        </div>
      </div>

      {/* Employee List */}
      <div style={s.listCard}>
        <div style={s.listHeader}>
          <h3 style={s.listTitle}>Employee Reports</h3>
          <div style={{ display: "flex", gap: 20 }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, color: "#868e96", fontWeight: 600 }}>
                TOTAL PACKAGE AMOUNT
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#6C5CE7" }}>
                ₹ {totalPackageSum.toLocaleString()}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, color: "#868e96", fontWeight: 600 }}>
                TOTAL TAC AMOUNT
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#00B894" }}>
                ₹ {totalTACSum.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr>
                {[
                  "Employee Name",
                  "Total Trips",
                  "Total Package Amount",
                  "Total TAC",
                  "Action",
                ].map((h, idx) => (
                  <th
                    key={h}
                    style={{
                      ...s.th,
                      textAlign: idx === 0 ? "left" : "center",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isReportLoading ? (
                [...Array(3)].map((_, i) => (
                  <tr key={i} style={i % 2 === 0 ? s.trEven : {}}>
                    <td style={s.td} colSpan={5}>
                      <div className="skeleton h-12 w-full opacity-20"></div>
                    </td>
                  </tr>
                ))
              ) : filtered.length > 0 ? (
                filtered.map((e, i) => {
                  const rev = e.totalSales || 0;
                  const trips = e.totalTrips || 0;
                  const tac = e.totalTAC || 0;
                  const initials =
                    e.salesPerson
                      ?.split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase() || "??";

                  return (
                    <tr
                      key={e.salesPerson || i}
                      style={i % 2 === 0 ? s.trEven : {}}
                    >
                      <td style={s.td}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                          }}
                        >
                          <div style={{ ...s.avatarSm, background: "#6C5CE7" }}>
                            {initials}
                          </div>
                          <div style={{ fontWeight: 700, color: "#2d3436" }}>
                            {e.salesPerson?.toUpperCase()}
                          </div>
                        </div>
                      </td>
                      <td
                        style={{
                          ...s.td,
                          textAlign: "center",
                          fontWeight: 700,
                          color: "#0984E3",
                        }}
                      >
                        {trips}
                      </td>
                      <td
                        style={{
                          ...s.td,
                          textAlign: "center",
                          fontWeight: 800,
                          color: "#6C5CE7",
                        }}
                      >
                        ₹ {rev.toLocaleString()}
                      </td>
                      <td
                        style={{
                          ...s.td,
                          textAlign: "center",
                          fontWeight: 800,
                          color: "#00B894",
                        }}
                      >
                        ₹ {tac.toLocaleString()}
                      </td>
                      <td style={{ ...s.td, textAlign: "center" }}>
                        <button
                          style={s.viewBtn}
                          onClick={() => setSelectedEmp(e)}
                        >
                          View Report
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    style={{
                      ...s.td,
                      textAlign: "center",
                      color: "#adb5bd",
                      padding: "40px 0",
                    }}
                  >
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
            {!isReportLoading && filtered.length > 0 && (
              <tfoot>
                <tr style={{ background: "#f8f9fa", fontWeight: 800 }}>
                  <td style={{ ...s.td, borderTop: "2px solid #e9ecef" }}>
                    TOTAL
                  </td>
                  <td
                    style={{
                      ...s.td,
                      textAlign: "center",
                      borderTop: "2px solid #e9ecef",
                    }}
                  >
                    {filtered.reduce(
                      (sum, e) => sum + (Number(e.totalTrips) || 0),
                      0
                    )}
                  </td>
                  <td
                    style={{
                      ...s.td,
                      textAlign: "center",
                      color: "#6C5CE7",
                      borderTop: "2px solid #e9ecef",
                    }}
                  >
                    ₹ {totalPackageSum.toLocaleString()}
                  </td>
                  <td
                    style={{
                      ...s.td,
                      textAlign: "center",
                      color: "#00B894",
                      borderTop: "2px solid #e9ecef",
                    }}
                  >
                    ₹ {totalTACSum.toLocaleString()}
                  </td>
                  <td
                    style={{
                      ...s.td,
                      textAlign: "center",
                      borderTop: "2px solid #e9ecef",
                    }}
                  ></td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const s = {
  page: {
    minHeight: "100vh",
    background: "#f0f2f8",
    fontFamily: "'Segoe UI', sans-serif",
    paddingBottom: 48,
  },
  header: {
    background: "#fff",
    borderBottom: "1px solid #e9ecef",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 32px",
    height: 64,
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  headerLeft: { display: "flex", alignItems: "center", gap: 24 },
  backBtn: {
    display: "flex",
    alignItems: "center",
    background: "#f0f2f8",
    border: "none",
    borderRadius: 8,
    padding: "8px 16px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 14,
    color: "#495057",
  },
  logo: {
    fontSize: 20,
    fontWeight: 800,
    letterSpacing: -0.5,
    display: "flex",
    alignItems: "center",
  },
  headerTitle: {
    display: "flex",
    alignItems: "center",
    fontWeight: 700,
    fontSize: 18,
    color: "#2d3436",
  },
  headerSub: {
    display: "flex",
    alignItems: "center",
    fontSize: 13,
    color: "#868e96",
    fontWeight: 500,
  },

  summaryBar: { display: "flex", gap: 20, padding: "24px 32px 0" },
  summaryCard: {
    flex: 1,
    background: "#fff",
    borderRadius: 16,
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    gap: 4,
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  },
  summaryVal: { fontSize: 28, fontWeight: 800, letterSpacing: -1 },
  summaryLabel: { fontSize: 13, color: "#868e96", fontWeight: 500 },

  topStrip: { display: "flex", gap: 16, padding: "20px 32px 0" },
  topCard: {
    flex: 1,
    background: "#fff",
    borderRadius: 16,
    padding: "18px 20px",
    display: "flex",
    alignItems: "center",
    gap: 16,
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    border: "2px solid transparent",
  },
  topAvatar: {
    width: 48,
    height: 48,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 800,
    fontSize: 16,
    flexShrink: 0,
  },
  topName: { fontWeight: 700, fontSize: 14, color: "#2d3436" },
  topRole: { fontSize: 12, color: "#868e96", marginTop: 2 },
  topRev: { fontWeight: 800, fontSize: 16 },

  listCard: {
    margin: "20px 32px 0",
    background: "#fff",
    borderRadius: 20,
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
    padding: "24px 28px",
  },
  listHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  listTitle: { margin: 0, fontSize: 18, fontWeight: 800, color: "#2d3436" },
  searchBox: {
    display: "flex",
    alignItems: "center",
    background: "#f8f9fa",
    borderRadius: 10,
    padding: "8px 14px",
    width: 280,
    border: "1.5px solid #e9ecef",
  },
  searchInput: {
    border: "none",
    background: "transparent",
    outline: "none",
    fontSize: 13,
    color: "#495057",
    flex: 1,
  },
  clearBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#adb5bd",
    display: "flex",
    alignItems: "center",
  },

  tableWrap: {
    overflowX: "auto",
    borderRadius: 12,
    border: "1px solid #f1f3f5",
  },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: {
    background: "#f8f9fa",
    padding: "12px 16px",
    textAlign: "left",
    fontWeight: 700,
    color: "#495057",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    borderBottom: "1px solid #e9ecef",
  },
  td: {
    padding: "14px 16px",
    color: "#495057",
    borderBottom: "1px solid #f1f3f5",
    verticalAlign: "middle",
  },
  trEven: { background: "#fafbfc" },
  idBadge: {
    background: "#e9ecef",
    borderRadius: 6,
    padding: "3px 9px",
    fontSize: 12,
    fontWeight: 700,
    color: "#495057",
  },
  avatarSm: {
    width: 38,
    height: 38,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 800,
    fontSize: 13,
    flexShrink: 0,
  },
  statusBadge: {
    borderRadius: 20,
    padding: "4px 12px",
    fontSize: 12,
    fontWeight: 700,
  },
  viewBtn: {
    background: "linear-gradient(135deg,#6C5CE7,#a29bfe)",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "8px 16px",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 13,
    whiteSpace: "nowrap",
    boxShadow: "0 2px 8px rgba(108,92,231,0.3)",
  },

  // ── Detail page styles ──
  detailPage: {
    minHeight: "100vh",
    background: "#f0f2f8",
    fontFamily: "'Segoe UI', sans-serif",
    paddingBottom: 48,
  },
  detailTopBar: {
    background: "#fff",
    borderBottom: "1px solid #e9ecef",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 32px",
    height: 64,
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  breadcrumb: { fontSize: 13, color: "#868e96", fontWeight: 500 },
  profileCard: {
    margin: "24px 32px 0",
    background: "#fff",
    borderRadius: 20,
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
    padding: "28px 32px",
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 900,
    flexShrink: 0,
  },
  profileName: { margin: 0, fontSize: 22, fontWeight: 800, color: "#2d3436" },
  profileRole: {
    fontSize: 14,
    color: "#868e96",
    marginTop: 4,
    fontWeight: 500,
  },
  rankBadge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "4px 12px",
    borderRadius: 20,
    border: "1.5px solid",
    fontSize: 12,
    fontWeight: 700,
  },
  contactItem: {
    display: "flex",
    alignItems: "center",
    fontSize: 13,
    color: "#636e72",
  },
  kpiRow: { display: "flex", gap: 16, marginTop: 24 },
  kpiChip: {
    flex: 1,
    borderRadius: 14,
    padding: "16px 18px",
    display: "flex",
    alignItems: "center",
  },

  tableCard: {
    margin: "20px 32px 0",
    background: "#fff",
    borderRadius: 20,
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
    padding: "24px 28px",
  },
  tableHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  tableTitle: { margin: 0, fontSize: 18, fontWeight: 800, color: "#2d3436" },
  filterRow: {
    display: "flex",
    gap: 6,
    flexWrap: "nowrap",
    overflowX: "auto",
    paddingBottom: 4,
    scrollbarWidth: "none",
  },
  filterBtn: {
    background: "#f0f2f8",
    border: "1.5px solid #e9ecef",
    borderRadius: 20,
    padding: "5px 14px",
    cursor: "pointer",
    fontSize: 12,
    fontWeight: 600,
    color: "#636e72",
    flexShrink: 0,
    whiteSpace: "nowrap",
  },
  filterBtnActive: {
    background: "linear-gradient(135deg,#6C5CE7,#a29bfe)",
    border: "1.5px solid #6C5CE7",
    color: "#fff",
    boxShadow: "0 2px 8px rgba(108,92,231,0.3)",
  },
  monthPill: {
    background: "#e3f2fd",
    borderRadius: 20,
    padding: "3px 10px",
    fontSize: 11,
    fontWeight: 700,
    color: "#0984E3",
  },
};

// ─── Pagination Styles ────────────────────────────────────────────────────────
const pg = {
  wrap: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 2px 0",
    borderTop: "1px solid #f1f3f5",
    marginTop: 4,
  },
  info: { fontSize: 13, color: "#868e96" },
  controls: { display: "flex", gap: 5, alignItems: "center" },
  btn: {
    minWidth: 36,
    height: 36,
    borderRadius: 9,
    border: "1.5px solid #e9ecef",
    background: "#fff",
    color: "#495057",
    fontWeight: 600,
    fontSize: 13,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 10px",
  },
  nav: { color: "#6C5CE7", borderColor: "#d8d3f7", background: "#f5f3ff" },
  active: {
    background: "linear-gradient(135deg,#6C5CE7,#a29bfe)",
    border: "1.5px solid #6C5CE7",
    color: "#fff",
    boxShadow: "0 3px 10px rgba(108,92,231,0.35)",
  },
  disabled: { opacity: 0.3, cursor: "not-allowed", background: "#f8f9fa" },
  ellipsis: {
    minWidth: 28,
    height: 36,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#adb5bd",
    fontSize: 15,
    fontWeight: 700,
  },
};
