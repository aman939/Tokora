import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { Bot } from "lucide-react";
import { modelData } from "../data/dashboardData";

export default function ModelUsage() {
  return (
    <section className="panel model-panel">
      <div className="panel-heading">
        <h3>
          <Bot color="#b6a1ff" />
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
                innerRadius={52}
                outerRadius={76}
                paddingAngle={2}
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
    </section>
  );
}