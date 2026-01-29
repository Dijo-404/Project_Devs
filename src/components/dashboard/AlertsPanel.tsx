import { AlertTriangle, Clock, TrendingDown } from "lucide-react";

interface Alert {
  id: string;
  message: string;
  type: "warning" | "critical" | "info";
  icon: typeof AlertTriangle;
}

const alerts: Alert[] = [
  {
    id: "1",
    message: "Zone C has no progress in the last 7 days",
    type: "critical",
    icon: AlertTriangle,
  },
  {
    id: "2",
    message: "Column construction is 20% behind schedule",
    type: "warning",
    icon: TrendingDown,
  },
  {
    id: "3",
    message: "Potential delay risk detected for Slab work",
    type: "info",
    icon: Clock,
  },
];

const typeStyles = {
  critical: "bg-destructive/10 border-destructive/30 text-destructive",
  warning: "bg-warning/10 border-warning/30 text-warning-foreground",
  info: "bg-primary/10 border-primary/30 text-primary",
};

export function AlertsPanel() {
  return (
    <div className="dashboard-card animate-fade-up" style={{ animationDelay: "600ms" }}>
      <h3 className="section-title mb-4">
        <AlertTriangle className="w-5 h-5 text-accent" />
        Alerts & Insights
      </h3>

      <div className="space-y-3">
        {alerts.map((alert) => {
          const Icon = alert.icon;
          return (
            <div
              key={alert.id}
              className={`flex items-start gap-3 p-3 rounded-lg border ${typeStyles[alert.type]}`}
            >
              <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{alert.message}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
