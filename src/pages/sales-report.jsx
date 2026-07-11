"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaChartBar,
  FaUsers,
  FaPlane,
  FaCalendarAlt,
  FaChevronLeft,
  FaChevronRight,
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
  FaChevronDown,
} from "react-icons/fa";
import { CiBadgeDollar } from "react-icons/ci";
import { getMonthlyReport, getPackageSummary, useGetUserProfile } from "../api";
import { useEffect } from "react";
// Generate years from 2018 to current year
const currentYear = new Date().getFullYear();
const years = Array.from(
  { length: currentYear - 2024 + 1 },
  (_, i) => currentYear - i
);

// Data generator per year (demo data only for 2026, others empty)
const MONTH_METADATA = [
  { month: "January", short: "JAN", num: "01" },
  { month: "February", short: "FEB", num: "02" },
  { month: "March", short: "MAR", num: "03" },
  { month: "April", short: "APR", num: "04" },
  { month: "May", short: "MAY", num: "05" },
  { month: "June", short: "JUN", num: "06" },
  { month: "July", short: "JUL", num: "07" },
  { month: "August", short: "AUG", num: "08" },
  { month: "September", short: "SEP", num: "09" },
  { month: "October", short: "OCT", num: "10" },
  { month: "November", short: "NOV", num: "11" },
  { month: "December", short: "DEC", num: "12" },
];

const Skeleton = ({ width, height, style = {} }) => (
  <div
    className="sales-skeleton"
    style={{
      width: width || "100%",
      height: height || "100%",
      borderRadius: "8px",
      ...style,
    }}
  />
);

const ROWS_PER_PAGE = 10;

function Pagination({ total, current, onChange }) {
  const totalPages = Math.ceil(total / ROWS_PER_PAGE);
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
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
    <div style={styles.pagination}>
      <div style={styles.pageInfo}>
        Showing <strong>{(current - 1) * ROWS_PER_PAGE + 1}</strong>–
        <strong>{Math.min(current * ROWS_PER_PAGE, total)}</strong> of{" "}
        <strong>{total}</strong> entries
      </div>
      <div style={styles.pageControls}>
        <button
          style={{
            ...styles.pageBtn,
            ...(current === 1 ? styles.pageBtnDisabled : styles.pageBtnNav),
          }}
          onClick={() => onChange(1)}
          disabled={current === 1}
          title="First page"
        >
          <FaAngleDoubleLeft size={11} />
        </button>
        <button
          style={{
            ...styles.pageBtn,
            ...(current === 1 ? styles.pageBtnDisabled : styles.pageBtnNav),
          }}
          onClick={() => onChange(current - 1)}
          disabled={current === 1}
          title="Previous"
        >
          <FaChevronLeft size={11} />
        </button>
        {getPageNumbers().map((p, idx) =>
          p === "..." ? (
            <span key={`ellipsis-${idx}`} style={styles.ellipsis}>
              …
            </span>
          ) : (
            <button
              key={p}
              style={{
                ...styles.pageBtn,
                ...(p === current ? styles.pageBtnActive : {}),
              }}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          )
        )}
        <button
          style={{
            ...styles.pageBtn,
            ...(current === totalPages
              ? styles.pageBtnDisabled
              : styles.pageBtnNav),
          }}
          onClick={() => onChange(current + 1)}
          disabled={current === totalPages}
          title="Next"
        >
          <FaChevronRight size={11} />
        </button>
        <button
          style={{
            ...styles.pageBtn,
            ...(current === totalPages
              ? styles.pageBtnDisabled
              : styles.pageBtnNav),
          }}
          onClick={() => onChange(totalPages)}
          disabled={current === totalPages}
          title="Last page"
        >
          <FaAngleDoubleRight size={11} />
        </button>
      </div>
    </div>
  );
}

export default function SalesReport() {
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

  return <SalesReportContent userData={userData} />;
}

function SalesReportContent({ userData }) {
  const router = useRouter();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selected, setSelected] = useState(0); // January default
  const [currentPage, setCurrentPage] = useState(1);
  const [dateType, setDateType] = useState("lead"); // "lead" | "travel"

  const selectedData = MONTH_METADATA[selected] || {};

  const { data: packageSummary, isLoading: isLoadingSummary } =
    getPackageSummary({
      variables: { year: selectedYear, month: selectedData?.num, dateType },
    });

  const { data: reportData, isLoading: isLoadingReport } = getMonthlyReport({
    variables: {
      year: selectedYear,
      page: currentPage,
      month: selectedData?.num,
      dateType,
    },
  });

  const monthlyStatsArray = packageSummary?.monthly || [];
  const yearlyStats = packageSummary?.yearly || {
    totalTacOfTheYear: 0,
    totalTripsSumOfTheYear: 0,
    totalCustomersOftheYear: 0,
  };

  const mergedMonthsData = MONTH_METADATA.map((m) => {
    const apiMonth = monthlyStatsArray.find((am) => am.month === Number(m.num));
    return {
      ...m,
      revenue: apiMonth ? apiMonth.totalTac : 0,
    };
  });

  const selectedMonthStats = monthlyStatsArray.find(
    (am) => am.month === Number(selectedData?.num)
  ) || {
    totalTac: 0,
    totalTrips: 0,
    totalCustomers: 0,
  };

  const maxRevenue = Math.max(...mergedMonthsData.map((m) => m.revenue), 1);

  const handleMonthSelect = (m, i) => {
    if (selected !== i) {
      setSelected(i);
      setCurrentPage(1);
    }
  };

  const handleYearChange = (e) => {
    setSelectedYear(Number(e.target.value));
    setSelected(0);
    setCurrentPage(1);
  };

  const handleDateTypeChange = (type) => {
    if (dateType !== type) {
      setDateType(type);
      setCurrentPage(1);
    }
  };

  const paginatedBookings = reportData?.data || [];
  const totalItems = reportData?.totalItems || 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      style={styles.page}
    >
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <button style={styles.backBtn} onClick={() => window.history.back()}>
            <FaArrowLeft style={{ marginRight: 8 }} />
            Back
          </button>
          <div className="flex items-center">
            <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
            <div style={{ width: 30, height: 60 }}></div>
          </div>
        </div>
        <div style={styles.headerTitle}>
          <FaChartBar style={{ color: "#6C5CE7", marginRight: 10 }} />
          Sales Report — {selectedYear}
        </div>
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          {/* Employee Report Button */}
          {userData?.data?.role === "super-admin" && (
            <button
              style={{
                padding: "10px 16px",
                background: "linear-gradient(135deg, #0984E3, #74b9ff)",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "14px",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(9, 132, 227, 0.25)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 16px rgba(9, 132, 227, 0.35)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(9, 132, 227, 0.25)";
              }}
              onClick={() => router.push("/employee-report")}
            >
              <FaUsers size={16} />
              Individual Report
            </button>
          )}

          {/* Year Selector */}
          <div style={styles.yearSelectorWrap}>
            <FaCalendarAlt
              style={{ color: "#6C5CE7", marginRight: 8, fontSize: 13 }}
            />
            <div style={styles.selectWrap}>
              <select
                value={selectedYear}
                onChange={handleYearChange}
                style={styles.yearSelect}
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              <FaChevronDown style={styles.selectArrow} size={10} />
            </div>
          </div>
        </div>
      </div>

      {/* Summary Bar */}
      <div style={styles.summaryBar}>
        {isLoadingSummary
          ? [1, 2, 3].map((i) => (
            <div key={i} style={styles.summaryCard}>
              <Skeleton
                width="120px"
                height="28px"
                style={{ marginBottom: 8 }}
              />
              <Skeleton width="140px" height="14px" />
            </div>
          ))
          : [
            {
              label: "Total Revenue (Yearly)",
              value: `₹ ${(
                yearlyStats.totalTacOfTheYear || 0
              ).toLocaleString()}`,
              color: "#6C5CE7",
            },
            {
              label: "Active Package Customers (Yearly)",
              value: yearlyStats.totalCustomersOftheYear || 0,
              color: "#00B894",
            },
            {
              label: "Total Trips (Yearly)",
              value: yearlyStats.totalTripsSumOfTheYear || 0,
              color: "#0984E3",
            },
          ].map((s, i) => (
            <div key={i} style={styles.summaryCard}>
              <span style={{ ...styles.summaryValue, color: s.color }}>
                {s.value}
              </span>
              <span style={styles.summaryLabel}>{s.label}</span>
            </div>
          ))}
      </div>

      {/* Date Type Section Header */}
      <div style={styles.sectionHeaderRow}>
        <div style={styles.sectionHeaderLabel}>
          <div style={styles.dateTabWrap}>
            <button
              style={{
                ...styles.dateTab,
                ...(dateType === "lead" ? styles.dateTabActive : styles.dateTabInactive),
              }}
              onClick={() => handleDateTypeChange("lead")}
            >
              <FaCalendarAlt style={{ marginRight: 8, fontSize: 13 }} />
              Lead Statistics
            </button>
            <button
              style={{
                ...styles.dateTab,
                ...(dateType === "travel" ? styles.dateTabActive : styles.dateTabInactive),
              }}
              onClick={() => handleDateTypeChange("travel")}
            >
              <FaPlane style={{ marginRight: 8, fontSize: 13 }} />
              Travel Date Statistics
            </button>
          </div>
        </div>

      </div>

      {/* Months Grid */}
      <div style={styles.gridArea}>
        {isLoadingSummary
          ? Array.from({ length: 12 }).map((_, i) => (
            <div key={i} style={styles.monthCard}>
              <Skeleton
                width="20px"
                height="14px"
                style={{ marginBottom: 4 }}
              />
              <Skeleton
                width="30px"
                height="12px"
                style={{ marginBottom: 12 }}
              />
              <div style={styles.barWrap}>
                <Skeleton width="12px" height="40px" />
              </div>
              <Skeleton
                width="40px"
                height="14px"
                style={{ marginTop: 8 }}
                theme="light"
              />
            </div>
          ))
          : mergedMonthsData.map((m, i) => {
            const isActive = selected === i;
            const barHeight =
              m.revenue > 0 ? Math.max((m.revenue / maxRevenue) * 56, 8) : 4;
            const hasData = m.revenue > 0;
            return (
              <button
                key={i}
                style={{
                  ...styles.monthCard,
                  ...(hasData ? styles.monthCardHasData : {}),
                  ...(isActive ? styles.monthCardActive : {}),
                }}
                onClick={() => handleMonthSelect(m, i)}
              >
                <div style={styles.monthNum}>{m.num}</div>
                <div style={styles.monthName}>{m.short}</div>
                <div style={styles.barWrap}>
                  <div
                    style={{
                      ...styles.bar,
                      height: barHeight,
                      background: isActive
                        ? "linear-gradient(180deg,#6C5CE7,#a29bfe)"
                        : hasData
                          ? "linear-gradient(180deg,#0984E3,#74b9ff)"
                          : "#e9ecef",
                    }}
                  />
                </div>
                <div
                  style={{
                    ...styles.monthRev,
                    color: hasData
                      ? isActive
                        ? "#6C5CE7"
                        : "#0984E3"
                      : "#bbb",
                  }}
                >
                  {hasData
                    ? `₹${m.revenue >= 1000
                      ? (m.revenue / 1000).toFixed(1) + "k"
                      : m.revenue
                    }`
                    : "—"}
                </div>
              </button>
            );
          })}
      </div>

      {/* Detail Panel */}
      {selectedData && (
        <div style={styles.detailPanel}>
          <div style={styles.detailHeader}>
            <div>
              <h2 style={styles.detailTitle}>
                {selectedData.month} {selectedYear} — Report
              </h2>
              <p style={styles.detailSub}>
                Detailed breakdown for {selectedData.month} {selectedYear} &nbsp;·&nbsp;
                <span style={{ color: dateType === "lead" ? "#6C5CE7" : "#0984E3", fontWeight: 700 }}>
                  {dateType === "lead" ? "Lead Date" : "Travel Date"}
                </span>
              </p>
            </div>
          </div>

          {/* Stat chips */}
          <div style={styles.statRow}>
            {isLoadingSummary
              ? [1, 2, 3].map((i) => (
                <div
                  key={i}
                  style={{
                    ...styles.statChip,
                    background: "#f8f9fa",
                    width: "200px",
                  }}
                >
                  <Skeleton
                    width="24px"
                    height="24px"
                    style={{ borderRadius: "50%", marginRight: 12 }}
                  />
                  <div>
                    <Skeleton
                      width="80px"
                      height="10px"
                      style={{ marginBottom: 6 }}
                    />
                    <Skeleton width="100px" height="20px" />
                  </div>
                </div>
              ))
              : [
                {
                  icon: <CiBadgeDollar />,
                  label: "Monthly Revenue (TAC)",
                  value: `₹ ${(
                    selectedMonthStats.totalTac || 0
                  ).toLocaleString()}`,
                  bg: "#f0edff",
                  col: "#6C5CE7",
                },
                {
                  icon: <FaUsers />,
                  label: "Monthly Customers",
                  value: selectedMonthStats.totalCustomers || 0,
                  bg: "#e0f7f0",
                  col: "#00B894",
                },
                {
                  icon: <FaPlane />,
                  label: "Monthly Trips",
                  value: selectedMonthStats.totalTrips || 0,
                  bg: "#e3f2fd",
                  col: "#0984E3",
                },
              ].map((s, i) => (
                <div key={i} style={{ ...styles.statChip, background: s.bg }}>
                  <span
                    style={{ color: s.col, marginRight: 8, fontSize: 16 }}
                  >
                    {s.icon}
                  </span>
                  <div>
                    <div
                      style={{
                        fontSize: 11,
                        color: "#888",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                      }}
                    >
                      {s.label}
                    </div>
                    <div
                      style={{ fontSize: 18, fontWeight: 700, color: s.col }}
                    >
                      {s.value}
                    </div>
                  </div>
                </div>
              ))}
          </div>

          {/* Bookings Table */}
          {isLoadingReport ? (
            <div style={styles.noData}>
              <p style={{ color: "#6C5CE7" }}>Loading Monthly Data...</p>
            </div>
          ) : paginatedBookings.length > 0 ? (
            <>
              <div style={styles.tableWrap}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      {[
                        "#",
                        "Lead Date",
                        "Start Date",
                        "Guest ID",
                        "Guest Name",
                        "Destination",
                        "Amount",
                        "Tac",
                        "Sales Person",
                      ].map((h) => (
                        <th key={h} style={{
                          ...styles.th,
                          ...(h === "Lead Date" ? { color: "#6C5CE7", background: "#f5f3ff" } : {}),
                        }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedBookings.map((b, i) => {
                      const rowNum = (currentPage - 1) * 10 + i + 1;
                      return (
                        <tr key={i} style={i % 2 === 0 ? styles.trEven : {}}>
                          <td
                            style={{
                              ...styles.td,
                              color: "#adb5bd",
                              fontWeight: 700,
                              width: 36,
                            }}
                          >
                            {rowNum}
                          </td>
                          <td style={{ ...styles.td, color: "#6C5CE7", fontWeight: 600 }}>
                            {b.leadDate
                              ? new Date(b.leadDate).toLocaleDateString("en-GB")
                              : b.createdAt
                                ? new Date(b.createdAt).toLocaleDateString("en-GB")
                                : "—"}
                          </td>
                          <td style={styles.td}>
                            {new Date(b.travelStartDate).toLocaleDateString(
                              "en-GB"
                            )}
                          </td>
                          <td style={styles.td}>
                            <span style={styles.cardBadge}>{b.guestId}</span>
                          </td>
                          <td style={{ ...styles.td, fontWeight: 600 }}>
                            {b.guestName}
                          </td>
                          <td style={styles.td}>{b.destination}</td>
                          <td
                            style={{
                              ...styles.td,
                              fontWeight: 700,
                              color: "#0984E3",
                            }}
                          >
                            ₹ {b.packageAmount.toLocaleString()}
                          </td>
                          <td
                            style={{
                              ...styles.td,
                              fontWeight: 700,
                              color: "#6C5CE7",
                            }}
                          >
                            ₹ {b.tac.toLocaleString()}
                          </td>
                          <td style={styles.td}>
                            <span
                              style={{
                                ...styles.statusBadge,
                                background: "#f0edff",
                                color: "#6C5CE7",
                              }}
                            >
                              {b.salesPerson?.toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <Pagination
                total={totalItems}
                current={currentPage}
                onChange={setCurrentPage}
              />
            </>
          ) : (
            <div style={styles.noData}>
              <FaChartBar
                style={{ fontSize: 40, color: "#dee2e6", marginBottom: 12 }}
              />
              <p style={{ color: "#adb5bd", fontSize: 15 }}>
                No bookings recorded for {selectedData.month} {selectedYear}{" "}
                yet.
              </p>
            </div>
          )}
        </div>
      )}

      {/* GLOBAL SKELETON ANIMATION */}
      <style jsx global>{`
        .sales-skeleton {
          background: #e2e8f0;
          background-image: linear-gradient(
            90deg,
            #e2e8f0 0%,
            #f8fafc 50%,
            #e2e8f0 100%
          );
          background-size: 200% 100%;
          animation: sales-skeleton-pulse 1.5s infinite linear;
        }

        @keyframes sales-skeleton-pulse {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
      `}</style>
    </motion.div>
  );
}

const styles = {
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
  logo: { fontSize: 20, fontWeight: 800, letterSpacing: -0.5 },
  logoBlue: { color: "#0984E3" },
  logoDark: { color: "#2d3436" },
  logoIcon: { color: "#0984E3", marginLeft: 4, fontSize: 14 },
  headerTitle: {
    display: "flex",
    alignItems: "center",
    fontWeight: 700,
    fontSize: 18,
    color: "#2d3436",
  },

  // Year selector
  yearSelectorWrap: { display: "flex", alignItems: "center" },
  selectWrap: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
  },
  yearSelect: {
    appearance: "none",
    WebkitAppearance: "none",
    background: "#f0edff",
    border: "1.5px solid #d8d3f7",
    borderRadius: 10,
    padding: "8px 36px 8px 14px",
    fontSize: 14,
    fontWeight: 700,
    color: "#6C5CE7",
    cursor: "pointer",
    outline: "none",
  },
  selectArrow: {
    position: "absolute",
    right: 12,
    color: "#6C5CE7",
    pointerEvents: "none",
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
  summaryValue: { fontSize: 28, fontWeight: 800, letterSpacing: -1 },
  summaryLabel: { fontSize: 13, color: "#868e96", fontWeight: 500 },
  gridArea: {
    display: "grid",
    gridTemplateColumns: "repeat(12, 1fr)",
    gap: 12,
    padding: "24px 32px",
  },
  monthCard: {
    background: "#fff",
    border: "2px solid transparent",
    borderRadius: 14,
    padding: "14px 8px 12px",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    transition: "all 0.2s",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  monthCardHasData: { boxShadow: "0 4px 16px rgba(9,132,227,0.12)" },
  monthCardActive: {
    border: "2px solid #6C5CE7",
    boxShadow: "0 4px 20px rgba(108,92,231,0.25)",
    transform: "translateY(-3px)",
  },
  monthNum: {
    fontSize: 10,
    color: "#adb5bd",
    fontWeight: 700,
    letterSpacing: 1,
  },
  monthName: {
    fontSize: 13,
    fontWeight: 800,
    color: "#343a40",
    letterSpacing: 0.5,
  },
  barWrap: {
    width: "100%",
    height: 60,
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    padding: "4px 0",
  },
  bar: {
    width: 20,
    borderRadius: 6,
    transition: "height 0.4s cubic-bezier(.34,1.56,.64,1)",
  },
  monthRev: { fontSize: 11, fontWeight: 700 },
  detailPanel: {
    margin: "0 32px",
    background: "#fff",
    borderRadius: 20,
    boxShadow: "0 8px 40px rgba(0,0,0,0.10)",
    padding: "28px 32px",
  },
  detailHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  detailTitle: { margin: 0, fontSize: 22, fontWeight: 800, color: "#2d3436" },
  detailSub: { margin: "4px 0 0", color: "#868e96", fontSize: 13 },
  closeBtn: {
    background: "#f8f9fa",
    border: "none",
    borderRadius: 8,
    width: 36,
    height: 36,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#868e96",
    fontSize: 14,
  },
  statRow: { display: "flex", gap: 16, marginBottom: 24 },
  statChip: {
    flex: 1,
    borderRadius: 14,
    padding: "16px 18px",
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
    padding: "13px 16px",
    color: "#495057",
    borderBottom: "1px solid #f1f3f5",
  },
  trEven: { background: "#fafbfc" },
  cardBadge: {
    background: "#e9ecef",
    borderRadius: 6,
    padding: "3px 8px",
    fontSize: 12,
    fontWeight: 700,
    color: "#495057",
  },
  statusBadge: {
    borderRadius: 20,
    padding: "4px 12px",
    fontSize: 12,
    fontWeight: 700,
  },
  noData: {
    textAlign: "center",
    padding: "48px 0",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  pagination: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 2px 0",
    borderTop: "1px solid #f1f3f5",
    marginTop: 4,
  },
  pageInfo: { fontSize: 13, color: "#868e96" },
  pageControls: { display: "flex", gap: 5, alignItems: "center" },
  pageBtn: {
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
    transition: "all 0.15s",
  },
  pageBtnNav: {
    color: "#6C5CE7",
    borderColor: "#d8d3f7",
    background: "#f5f3ff",
  },
  pageBtnActive: {
    background: "linear-gradient(135deg,#6C5CE7,#a29bfe)",
    border: "1.5px solid #6C5CE7",
    color: "#fff",
    boxShadow: "0 3px 10px rgba(108,92,231,0.35)",
  },
  pageBtnDisabled: {
    opacity: 0.3,
    cursor: "not-allowed",
    background: "#f8f9fa",
  },
  ellipsis: {
    minWidth: 28,
    height: 36,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#adb5bd",
    fontSize: 15,
    fontWeight: 700,
    userSelect: "none",
  },

  // Date type tab toggle
  sectionHeaderRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "4px 32px 0",
  },
  sectionHeaderLabel: {
    display: "flex",
    alignItems: "center",
    fontSize: 15,
    fontWeight: 700,
    color: "#495057",
    letterSpacing: 0.2,
  },
  dateTabWrap: {
    display: "flex",
    background: "#e8e9f0",
    borderRadius: 14,
    padding: 5,
    gap: 4,
  },
  dateTab: {
    display: "flex",
    alignItems: "center",
    padding: "10px 24px",
    borderRadius: 10,
    border: "none",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.2s",
    letterSpacing: 0.2,
  },
  dateTabActive: {
    background: "linear-gradient(135deg, #6C5CE7, #a29bfe)",
    color: "#fff",
    boxShadow: "0 4px 14px rgba(108,92,231,0.32)",
  },
  dateTabInactive: {
    background: "transparent",
    color: "#868e96",
  },
};
