import { Activity, Calendar, MapPin } from "lucide-react";

interface DashboardHeaderProps {
  projectTitle: string;
  siteName: string;
  lastScanDate: string;
  status: "on-track" | "slight-delay" | "critical-delay";
}

const statusConfig = {
  "on-track": {
    label: "On Track",
    className: "status-badge-success",
  },
  "slight-delay": {
    label: "Slight Delay",
    className: "status-badge-warning",
  },
  "critical-delay": {
    label: "Critical Delay",
    className: "status-badge-danger",
  },
};

export function DashboardHeader({
  projectTitle,
  siteName,
  lastScanDate,
  status,
}: DashboardHeaderProps) {
  const statusInfo = statusConfig[status];

  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl md:text-2xl font-bold text-foreground">
              {projectTitle}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                {siteName}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                Last Scan: {lastScanDate}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className={`status-badge ${statusInfo.className}`}>
              <Activity className="w-4 h-4" />
              {statusInfo.label}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
