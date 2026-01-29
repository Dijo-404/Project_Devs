import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  suffix?: string;
  icon: LucideIcon;
  trend?: "positive" | "negative" | "neutral";
  delay?: number;
}

const trendColors = {
  positive: "text-success",
  negative: "text-destructive",
  neutral: "text-primary",
};

export function StatCard({
  title,
  value,
  suffix = "",
  icon: Icon,
  trend = "neutral",
  delay = 0,
}: StatCardProps) {
  return (
    <div
      className="dashboard-card animate-fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="stat-label">{title}</p>
          <p className={`stat-value ${trendColors[trend]}`}>
            {value}
            {suffix && <span className="text-xl ml-0.5">{suffix}</span>}
          </p>
        </div>
        <div className="p-2.5 rounded-lg bg-primary/10">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>
    </div>
  );
}
