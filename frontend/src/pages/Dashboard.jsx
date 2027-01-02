import {
  MessageCircle,
  Database,
  IndianRupee,
  Leaf,
  TrendingUp,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import UsageAnalytics from "../components/UsageAnalytics";
import ModelUsage from "../components/ModelUsage";

import "../styles/Dashboard.css";

export default function Dashboard() {
  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <section className="dashboard-content">
          <div className="welcome-row">
            <div>
              <h1>Welcome back, Rohit! 👋</h1>
              <p>Smarter conversations. Lower costs.</p>
            </div>

            <div className="savings-banner">
              <TrendingUp size={34} />

              <div>
                <h3>You're saving 68% on AI costs!</h3>
                <p>Great job using Tokora efficiently!</p>
              </div>
            </div>
          </div>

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

          <div className="dashboard-grid">
            <UsageAnalytics />
            <ModelUsage />
          </div>
        </section>
      </main>
    </div>
  );
}