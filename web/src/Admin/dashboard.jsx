import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";


const salesData = [
  { time: "12 AM", val: 200 },
  { time: "4 AM", val: 400 },
  { time: "8 AM", val: 600 },
  { time: "12 PM", val: 1230 },
  { time: "4 PM", val: 900 },
  { time: "8 PM", val: 700 },
];

const topItems = [
  { name: "Veg Burger", count: 12, color: "#22c55e" },
  { name: "Masala Fries", count: 8, color: "#f97316" },
  { name: "Paneer Wrap", count: 6, color: "#3b82f6" },
  { name: "Lemonade", count: 5, color: "#facc15" },
];

const pieData = [
  { name: "Completed", value: 16, color: "#22c55e" },
  { name: "Preparing", value: 5, color: "#3b82f6" },
  { name: "Cancelled", value: 3, color: "#ef4444" },
];

const activeOrders = [
  {
    id: "#1243",
    items: 2,
    desc: "Veg Burger, Masala Fries",
    status: "Preparing",
    time: "11:35 AM",
  },
  {
    id: "#1244",
    items: 1,
    desc: "Paneer Wrap",
    status: "Confirmed",
    time: "11:36 AM",
  },
  {
    id: "#1245",
    items: 3,
    desc: "2x Veg Burger, 1 Lemonade",
    status: "Preparing",
    time: "11:37 AM",
  },
  {
    id: "#1246",
    items: 1,
    desc: "Masala Fries",
    status: "Confirmed",
    time: "11:38 AM",
  },
];

const liveQueue = [
  { label: "Now Preparing", orderId: "#1243", sub: null, icon: "🍳" },
  { label: "Up Next", orderId: "#1244", sub: null, icon: "⏭️" },
  { label: "", orderId: "#1245", sub: "2 Orders ahead", icon: null },
  { label: "", orderId: "#1246", sub: "3 Orders ahead", icon: null },
];

const navItems = [
  { icon: "⊞", label: "Dashboard", active: true },
  { icon: "📋", label: "Orders" },
  { icon: "🔢", label: "Queue" },
  { icon: "☰", label: "Menu" },
  { icon: "📊", label: "Analytics" },
  { icon: "👥", label: "Customers" },
  { icon: "⚙️", label: "Settings" },
];

/* ── Sub-components ── */
const StatusBadge = ({ status }) => {
  const styles = {
    Preparing: { bg: "#fff7ed", color: "#c2410c", border: "#fed7aa" },
    Confirmed: { bg: "#f0fdf4", color: "#15803d", border: "#bbf7d0" },
  };
  const s = styles[status] || styles.Confirmed;
  return (
    <span
      style={{
        fontSize: "11px",
        fontWeight: 600,
        padding: "3px 9px",
        borderRadius: "20px",
        background: s.bg,
        color: s.color,
        border: `1px solid ${s.border}`,
      }}
    >
      {status}
    </span>
  );
};

const StatCard = ({ label, value, sub, accent, large }) => (
  <div
    style={{
      background: accent ? accent : "#fff",
      borderRadius: "14px",
      padding: "18px 20px",
      border: "1px solid #f0f0f0",
      flex: 1,
      minWidth: 0,
    }}
  >
    <p
      style={{
        fontSize: "12px",
        color: accent ? "rgba(255,255,255,0.8)" : "#6b7280",
        margin: "0 0 4px",
        fontWeight: 500,
      }}
    >
      {label}
    </p>
    <p
      style={{
        fontSize: large ? "28px" : "26px",
        fontWeight: 700,
        margin: "0 0 2px",
        color: accent ? "#fff" : "#111827",
        lineHeight: 1.1,
      }}
    >
      {value}
    </p>
    <p
      style={{
        fontSize: "11px",
        color: accent ? "rgba(255,255,255,0.7)" : "#9ca3af",
        margin: 0,
      }}
    >
      {sub}
    </p>
  </div>
);

/* ── Main Dashboard ── */
export default function RullioDashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: "#f4f5f7",
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        fontSize: "13px",
        overflow: "hidden",
      }}
    >
      {/* ── Sidebar ── */}
      <div
        style={{
          width: "200px",
          background: "#111827",
          display: "flex",
          flexDirection: "column",
          padding: "0",
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: "22px 20px 18px",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <span
            style={{
              fontSize: "22px",
              fontWeight: 800,
              color: "#22c55e",
              letterSpacing: "-0.5px",
            }}
          >
            Rullio
          </span>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px" }}>
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "9px 12px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                background:
                  activeNav === item.label ? "#22c55e" : "transparent",
                color: activeNav === item.label ? "#fff" : "#9ca3af",
                fontSize: "13px",
                fontWeight: activeNav === item.label ? 600 : 400,
                marginBottom: "2px",
                transition: "all 0.15s",
                textAlign: "left",
              }}
            >
              <span
                style={{ fontSize: "15px", width: "18px", textAlign: "center" }}
              >
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div
          style={{
            padding: "12px 10px",
            borderTop: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <button
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "9px 12px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              background: "transparent",
              color: "#9ca3af",
              fontSize: "13px",
            }}
          >
            <span>🚪</span> Logout
          </button>
        </div>
      </div>

      
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Topbar */}
        <div
          style={{
            background: "#fff",
            borderBottom: "1px solid #f0f0f0",
            padding: "12px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <h1
            style={{
              fontSize: "18px",
              fontWeight: 700,
              margin: 0,
              color: "#111827",
            }}
          >
            Dashboard
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{ fontSize: "13px", color: "#374151", fontWeight: 500 }}
            >
              Street Bites Stall
            </span>
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                background: "#22c55e",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
              }}
            >
              👨‍🍳
            </div>
          </div>
        </div>

        {/* Scrollable body */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {/* ── Stat Cards ── */}
          <div style={{ display: "flex", gap: "14px" }}>
            <StatCard label="Total Orders" value="24" sub="Today" />
            <StatCard
              label="Active Orders"
              value="8"
              sub="Preparing"
              accent="#3b82f6"
            />
            <StatCard
              label="Completed Orders"
              value="16"
              sub="Today"
              accent="#22c55e"
            />
            <StatCard label="Revenue" value="₹2,340" sub="Today" />
          </div>

          {/* ── Row 2: Active Orders + Live Queue ── */}
          <div style={{ display: "flex", gap: "14px" }}>
            {/* Active Orders */}
            <div
              style={{
                flex: 2,
                background: "#fff",
                borderRadius: "14px",
                padding: "16px 18px",
                border: "1px solid #f0f0f0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#111827",
                  }}
                >
                  Active Orders
                </h3>
                <a
                  href="#"
                  style={{
                    fontSize: "12px",
                    color: "#22c55e",
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  View All Orders →
                </a>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #f3f4f6" }}>
                    {["Order", "Items", "Details", "Status", "Time"].map(
                      (h) => (
                        <th
                          key={h}
                          style={{
                            textAlign: "left",
                            padding: "6px 8px",
                            fontSize: "11px",
                            color: "#9ca3af",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: "0.4px",
                          }}
                        >
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {activeOrders.map((o) => (
                    <tr
                      key={o.id}
                      style={{ borderBottom: "1px solid #f9fafb" }}
                    >
                      <td style={{ padding: "9px 8px" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          <div
                            style={{
                              width: "26px",
                              height: "26px",
                              borderRadius: "7px",
                              background: "#f0fdf4",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "12px",
                            }}
                          >
                            🧾
                          </div>
                          <span style={{ fontWeight: 600, color: "#111827" }}>
                            {o.id}
                          </span>
                        </div>
                      </td>
                      <td style={{ padding: "9px 8px", color: "#6b7280" }}>
                        {o.items} items
                      </td>
                      <td
                        style={{
                          padding: "9px 8px",
                          color: "#374151",
                          maxWidth: "160px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {o.desc}
                      </td>
                      <td style={{ padding: "9px 8px" }}>
                        <StatusBadge status={o.status} />
                      </td>
                      <td style={{ padding: "9px 8px", color: "#9ca3af" }}>
                        {o.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Live Queue */}
            <div
              style={{
                flex: 1,
                background: "#fff",
                borderRadius: "14px",
                padding: "16px 18px",
                border: "1px solid #f0f0f0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "6px" }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "14px",
                      fontWeight: 700,
                      color: "#111827",
                    }}
                  >
                    Live Queue
                  </h3>
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: "#22c55e",
                      display: "inline-block",
                    }}
                  />
                </div>
                <a
                  href="#"
                  style={{
                    fontSize: "12px",
                    color: "#22c55e",
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  View Full Queue →
                </a>
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {liveQueue.map((q, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "9px 12px",
                      borderRadius: "10px",
                      background:
                        i < 2 ? (i === 0 ? "#f0fdf4" : "#eff6ff") : "#f9fafb",
                      border: `1px solid ${
                        i === 0 ? "#bbf7d0" : i === 1 ? "#bfdbfe" : "#f0f0f0"
                      }`,
                    }}
                  >
                    <div>
                      {q.label ? (
                        <p
                          style={{
                            fontSize: "11px",
                            color: i === 0 ? "#15803d" : "#1d4ed8",
                            fontWeight: 600,
                            margin: "0 0 1px",
                          }}
                        >
                          {q.icon} {q.label}
                        </p>
                      ) : null}
                      <p
                        style={{
                          fontSize: "13px",
                          fontWeight: 700,
                          color: "#111827",
                          margin: 0,
                        }}
                      >
                        {q.orderId}
                      </p>
                      {q.sub && (
                        <p
                          style={{
                            fontSize: "11px",
                            color: "#9ca3af",
                            margin: 0,
                          }}
                        >
                          {q.sub}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Row 3: Charts ── */}
          <div style={{ display: "flex", gap: "14px" }}>
            {/* Sales Overview */}
            <div
              style={{
                flex: 2,
                background: "#fff",
                borderRadius: "14px",
                padding: "16px 18px",
                border: "1px solid #f0f0f0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#111827",
                  }}
                >
                  Sales Overview
                </h3>
                <span
                  style={{
                    fontSize: "12px",
                    color: "#6b7280",
                    background: "#f3f4f6",
                    padding: "3px 10px",
                    borderRadius: "8px",
                  }}
                >
                  Today ▾
                </span>
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <LineChart data={salesData}>
                  <XAxis
                    dataKey="time"
                    tick={{ fontSize: 11, fill: "#9ca3af" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#9ca3af" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `₹${v}`}
                  />
                  <Tooltip
                    formatter={(v) => [`₹${v}`, "Revenue"]}
                    contentStyle={{
                      fontSize: "12px",
                      borderRadius: "8px",
                      border: "1px solid #f0f0f0",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="val"
                    stroke="#22c55e"
                    strokeWidth={2.5}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Top Items */}
            <div
              style={{
                flex: 1,
                background: "#fff",
                borderRadius: "14px",
                padding: "16px 18px",
                border: "1px solid #f0f0f0",
              }}
            >
              <h3
                style={{
                  margin: "0 0 12px",
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                Top Items
              </h3>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {topItems.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "8px",
                        background: item.color + "20",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "14px",
                      }}
                    >
                      {item.name.includes("Burger")
                        ? "🍔"
                        : item.name.includes("Fries")
                        ? "🍟"
                        : item.name.includes("Wrap")
                        ? "🌯"
                        : "🍋"}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: "3px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: 500,
                            color: "#374151",
                          }}
                        >
                          {item.name}
                        </span>
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: 600,
                            color: "#111827",
                          }}
                        >
                          {item.count}
                        </span>
                      </div>
                      <div
                        style={{
                          height: "4px",
                          background: "#f3f4f6",
                          borderRadius: "2px",
                        }}
                      >
                        <div
                          style={{
                            height: "4px",
                            background: item.color,
                            borderRadius: "2px",
                            width: `${(item.count / 12) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Distribution */}
            <div
              style={{
                flex: 1,
                background: "#fff",
                borderRadius: "14px",
                padding: "16px 18px",
                border: "1px solid #f0f0f0",
              }}
            >
              <h3
                style={{
                  margin: "0 0 8px",
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                Order Distribution
              </h3>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <PieChart width={110} height={110}>
                  <Pie
                    data={pieData}
                    cx={50}
                    cy={50}
                    innerRadius={28}
                    outerRadius={50}
                    dataKey="value"
                    paddingAngle={2}
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "7px",
                  }}
                >
                  {pieData.map((d) => (
                    <div
                      key={d.name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <span
                        style={{
                          width: "9px",
                          height: "9px",
                          borderRadius: "50%",
                          background: d.color,
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: "11px", color: "#6b7280" }}>
                        {d.name} {d.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
