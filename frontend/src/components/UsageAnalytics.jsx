import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { ChartNoAxesColumnIncreasing } from "lucide-react";
import { usageData } from "../data/dashboardData";

export default function UsageAnalytics() {
  return (
    <section className="panel usage-panel">
      <div className="panel-heading">
        <h3>
          <ChartNoAxesColumnIncreasing color="#9365ff" />
          Usage Analytics
        </h3>

        <select defaultValue="Last 7 Days">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
        </select>
      </div>

      <div className="chart-legend">
        <span><i className="blue-dot" />Tokens Used</span>
        <span><i className="purple-dot" />Cost</span>
      </div>

      <div className="usage-chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={usageData}>
            <defs>
              <linearGradient id="tokenGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#159df5" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#159df5" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#252744" strokeDasharray="3 3" />

            <XAxis dataKey="day" stroke="#a8a8c5" />
            <YAxis stroke="#a8a8c5" />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="tokens"
              stroke="#159df5"
              fill="url(#tokenGradient)"
              strokeWidth={3}
            />

            <Area
              type="monotone"
              dataKey="cost"
              stroke="#853bff"
              fill="transparent"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}