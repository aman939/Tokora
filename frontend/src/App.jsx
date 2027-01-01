

import React from "react";
import tokoralogo from "./assets/tokora-logo.png";
import {
  LayoutDashboard,
  MessageCircle,
  ChartNoAxesColumnIncreasing,
  History,
  Settings,
  Search,
  Bell,
  Moon,
  ChevronDown,
  Database,
  IndianRupee,
  Leaf,
  TrendingUp,
  TrendingDown,
  Bot,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "./App.css";

const usageData = [
  { day: "Mon", tokens: 50000, cost: 25000 },
  { day: "Tue", tokens: 85000, cost: 45000 },
  { day: "Wed", tokens: 112000, cost: 65000 },
  { day: "Thu", tokens: 115000, cost: 70000 },
  { day: "Fri", tokens: 90000, cost: 50000 },
  { day: "Sat", tokens: 112000, cost: 72000 },
  { day: "Sun", tokens: 115000, cost: 70000 },
];

const modelData = [
  { name: "GPT-4o", value: 65, color: "#7138f5" },
  { name: "Gemini", value: 22, color: "#159df5" },
  { name: "Claude", value: 13, color: "#10c99a" },
];

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "New Chat", icon: MessageCircle },
    { name: "Analytics", icon: ChartNoAxesColumnIncreasing },
    { name: "History", icon: History },
    { name: "Settings", icon: Settings },
  ];

  return (
    <aside className="sidebar">

      {/* TOKORA LOGO */}
      <div className="brand">
        <img
          src={tokoralogo}
          alt="Tokora logo"
          className="brand-image"
        />
      </div>

      {/* SIDEBAR MENU */}
      <nav className="navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className={`nav-item ${item.active ? "active" : ""}`}
            >
              <Icon size={23} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </nav>

      {/* PROFILE AT BOTTOM */}
      <div className="profile">
        <div className="avatar">RS</div>

        <div className="profile-info">
          <strong>Rohit Sharma</strong>
          <small>rohit@tokora.com</small>
        </div>

        <ChevronDown size={18} />
      </div>

    </aside>
  );
}

function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color,
  down,
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className={`stat-icon ${color}`}>
          <Icon size={25} />
        </div>

        <div className="stat-info">
          <p>{title}</p>
          <h2>{value}</h2>
        </div>
      </div>

      <div className="stat-change">
        {down ? (
          <TrendingDown size={16} />
        ) : (
          <TrendingUp size={16} />
        )}
        {change}
      </div>
    </div>
  );
}

function UsageAnalytics() {
  return (
    <div className="panel usage-panel">
      <div className="panel-heading">
        <h3>
          <ChartNoAxesColumnIncreasing
            size={22}
            color="#9365ff"
          />
          Usage Analytics
        </h3>

        <select defaultValue="Last 7 Days">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
        </select>
      </div>

      <div className="chart-legend">
        <span>
          <i className="blue-dot" />
          Tokens Used
        </span>

        <span>
          <i className="purple-dot" />
          Cost
        </span>
      </div>

      <div className="usage-chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={usageData}>
            <defs>
              <linearGradient
                id="tokenGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#159df5"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="#159df5"
                  stopOpacity={0}
                />
              </linearGradient>

              <linearGradient
                id="costGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#853bff"
                  stopOpacity={0.25}
                />
                <stop
                  offset="95%"
                  stopColor="#853bff"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#252744"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="day"
              stroke="#a8a8c5"
              tick={{ fill: "#a8a8c5", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              stroke="#a8a8c5"
              tick={{ fill: "#a8a8c5", fontSize: 12 }}
              tickFormatter={(v) => `${v / 1000}K`}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                background: "#17182d",
                border: "1px solid #34345c",
                borderRadius: "10px",
                color: "#fff",
              }}
            />

            <Area
              type="monotone"
              dataKey="tokens"
              stroke="#159df5"
              strokeWidth={3}
              fill="url(#tokenGradient)"
            />

            <Area
              type="monotone"
              dataKey="cost"
              stroke="#853bff"
              strokeWidth={3}
              fill="url(#costGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function ModelUsage() {
  return (
    <div className="panel model-panel">
      <div className="panel-heading">
        <h3>
          <Bot size={22} color="#b6a1ff" />
          Model Usage
        </h3>
      </div>

      <div className="model-content">
        <div className="donut-chart">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={modelData}
                dataKey="value"
                cx="50%"
                cy="50%"
                innerRadius={54}
                outerRadius={79}
                paddingAngle={1}
                stroke="none"
              >
                {modelData.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="donut-center">
            <strong>65%</strong>
            <small>GPT-4o</small>
          </div>
        </div>

        <div className="model-legend">
          {modelData.map((model) => (
            <div className="model-item" key={model.name}>
              <span>
                <i style={{ background: model.color }} />
                {model.name}
              </span>
              <strong>{model.value}%</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <>
      <Sidebar />

      <main className="main-content">

        {/* TOP NAVBAR */}
        <header className="topbar">
          <div className="search-box">
            <Search size={20} />
            <input placeholder="Search chats, models..." />
          </div>

          <div className="top-actions">
            <button className="notification">
              <Bell size={22} />
              <span>3</span>
            </button>

            <button className="theme-btn">
              <Moon size={20} />
              <ChevronDown size={15} />
            </button>
          </div>
        </header>

        {/* DASHBOARD */}
        <section className="dashboard-content">

          <div className="welcome-row">
            <div>
              <h1>Welcome back, Rohit! 👋</h1>
              <p>Smarter conversations. Lower costs.</p>
            </div>

            <div className="savings-banner">
              <TrendingUp size={40} />

              <div>
                <h3>You're saving 68% on AI costs!</h3>
                <p>Great job using Tokora efficiently!</p>
              </div>

              <span>🎉</span>
            </div>
          </div>

          {/* STATISTICS */}
          <div className="stats-grid">

            <StatCard
              title="Total Chats"
              value="342"
              change="12%"
              icon={MessageCircle}
              color="blue"
            />

            <StatCard
              title="Tokens Used"
              value="125K"
              change="28%"
              icon={Database}
              color="purple"
              down
            />

            <StatCard
              title="Total Cost"
              value="₹6.25"
              change="68%"
              icon={IndianRupee}
              color="yellow"
              down
            />

            <StatCard
              title="Money Saved"
              value="₹12.80"
              change="68%"
              icon={Leaf}
              color="green"
            />

          </div>

          {/* ANALYTICS */}
          <div className="dashboard-grid">
            <UsageAnalytics />
            <ModelUsage />
          </div>

        </section>
      </main>
    </>
  );
}

export default function App() {
  return (
    <div className="app">
      <Dashboard />
    </div>
  );
}
