import {
  LayoutDashboard,
  MessageCircle,
  ChartNoAxesColumnIncreasing,
  History,
  Settings,
  ChevronDown,
} from "lucide-react";

import tokoraLogo from "../assets/tokora-logo.png";
import "../styles/Sidebar.css";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "New Chat", icon: MessageCircle },
  { name: "Analytics", icon: ChartNoAxesColumnIncreasing },
  { name: "History", icon: History },
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <img
          src={tokoraLogo}
          alt="Tokora Logo"
          className="brand-logo"
        />
      </div>

      <nav className="navigation">
        {menuItems.map(({ name, icon: Icon }) => (
          <button
            type="button"
            key={name}
            className={`nav-item ${
              name === "Dashboard" ? "active" : ""
            }`}
          >
            <Icon size={21} />
            <span>{name}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="profile">
          <div className="avatar">RS</div>

          <div className="profile-info">
            <strong>Rohit Sharma</strong>
            <small>rohit@tokora.com</small>
          </div>

          <ChevronDown size={18} />
        </div>
      </div>
    </aside>
  );
}