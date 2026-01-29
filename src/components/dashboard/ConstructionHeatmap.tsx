import { useState } from "react";

interface Zone {
  id: string;
  name: string;
  status: "complete" | "progress" | "delayed" | "notstarted";
  completion: number;
  row: number;
  col: number;
}

const zones: Zone[] = [
  { id: "A", name: "Zone A - Foundation", status: "complete", completion: 100, row: 0, col: 0 },
  { id: "B", name: "Zone B - East Wing", status: "complete", completion: 95, row: 0, col: 1 },
  { id: "C", name: "Zone C - Central Block", status: "delayed", completion: 35, row: 0, col: 2 },
  { id: "D", name: "Zone D - West Wing", status: "progress", completion: 60, row: 0, col: 3 },
  { id: "E", name: "Zone E - South Block", status: "progress", completion: 55, row: 1, col: 0 },
  { id: "F", name: "Zone F - Main Hall", status: "progress", completion: 70, row: 1, col: 1 },
  { id: "G", name: "Zone G - Utilities", status: "delayed", completion: 25, row: 1, col: 2 },
  { id: "H", name: "Zone H - Parking", status: "notstarted", completion: 0, row: 1, col: 3 },
];

const statusClasses = {
  complete: "zone-complete",
  progress: "zone-progress",
  delayed: "zone-delayed",
  notstarted: "zone-notstarted",
};

const statusLabels = {
  complete: "Completed",
  progress: "In Progress",
  delayed: "Delayed",
  notstarted: "Not Started",
};

export function ConstructionHeatmap() {
  const [hoveredZone, setHoveredZone] = useState<Zone | null>(null);

  return (
    <div className="dashboard-card animate-fade-up" style={{ animationDelay: "300ms" }}>
      <h3 className="section-title mb-4">Construction Site Heatmap</h3>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-4 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded zone-complete" />
          <span className="text-muted-foreground">Completed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded zone-progress" />
          <span className="text-muted-foreground">In Progress</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded zone-delayed" />
          <span className="text-muted-foreground">Delayed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded zone-notstarted" />
          <span className="text-muted-foreground">Not Started</span>
        </div>
      </div>

      {/* Grid Map */}
      <div className="relative">
        <div className="grid grid-cols-4 gap-2">
          {zones.map((zone) => (
            <div
              key={zone.id}
              className={`${statusClasses[zone.status]} relative h-20 md:h-24 rounded-lg cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg flex items-center justify-center`}
              onMouseEnter={() => setHoveredZone(zone)}
              onMouseLeave={() => setHoveredZone(null)}
            >
              <span className="text-white font-bold text-lg drop-shadow-md">
                {zone.id}
              </span>
            </div>
          ))}
        </div>

        {/* Tooltip */}
        {hoveredZone && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-card border border-border rounded-lg shadow-lg p-3 z-10 min-w-48 pointer-events-none">
            <p className="font-semibold text-foreground">{hoveredZone.name}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Status: {statusLabels[hoveredZone.status]}
            </p>
            <p className="text-sm text-muted-foreground">
              Completion: {hoveredZone.completion}%
            </p>
            <div className="mt-2 progress-track h-2">
              <div
                className={`progress-fill ${
                  hoveredZone.status === "complete"
                    ? "progress-fill-success"
                    : hoveredZone.status === "delayed"
                    ? "bg-destructive"
                    : "progress-fill-accent"
                }`}
                style={{ width: `${hoveredZone.completion}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
