import { Search, Bell, Moon, ChevronDown } from "lucide-react";

export default function Topbar() {
  return (
    <header className="topbar">
      <label className="search-box">
        <Search size={19} />
        <input placeholder="Search chats, models..." />
      </label>

      <div className="top-actions">
        <button className="notification">
          <Bell size={21} />
          <span>3</span>
        </button>

        <button className="theme-btn">
          <Moon size={19} />
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}