import { TrendingDown, TrendingUp } from "lucide-react";

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color,
  down = false,
}) {
  const TrendIcon = down ? TrendingDown : TrendingUp;

  return (
    <article className="stat-card">
      <div className="stat-top">
        <div className={`stat-icon ${color}`}>
          <Icon size={23} />
        </div>

        <div className="stat-info">
          <p>{title}</p>
          <h2>{value}</h2>
        </div>
      </div>

      <div className="stat-change">
        <TrendIcon size={15} />
        {change}
      </div>
    </article>
  );
}