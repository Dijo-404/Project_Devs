import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

interface ScheduleTask {
  task: string;
  planned: number;
  actual: number;
  status: "on-track" | "slight-delay" | "delayed";
}

const scheduleData: ScheduleTask[] = [
  { task: "Foundation", planned: 100, actual: 100, status: "on-track" },
  { task: "Columns", planned: 80, actual: 60, status: "delayed" },
  { task: "Slab", planned: 50, actual: 40, status: "slight-delay" },
  { task: "Walls", planned: 30, actual: 20, status: "delayed" },
];

const statusConfig = {
  "on-track": {
    label: "On Track",
    icon: CheckCircle,
    className: "text-success",
  },
  "slight-delay": {
    label: "Slight Delay",
    icon: AlertTriangle,
    className: "text-warning",
  },
  delayed: {
    label: "Delayed",
    icon: XCircle,
    className: "text-destructive",
  },
};

export function ScheduleTable() {
  return (
    <div className="dashboard-card animate-fade-up" style={{ animationDelay: "500ms" }}>
      <h3 className="section-title mb-4">Schedule Comparison</h3>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground font-semibold">Task</TableHead>
              <TableHead className="text-muted-foreground font-semibold text-center">
                Planned %
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold text-center">
                Actual %
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {scheduleData.map((item, index) => {
              const StatusIcon = statusConfig[item.status].icon;
              return (
                <TableRow
                  key={item.task}
                  className="border-border hover:bg-secondary/50 transition-colors"
                >
                  <TableCell className="font-medium text-foreground">
                    {item.task}
                  </TableCell>
                  <TableCell className="text-center text-muted-foreground">
                    {item.planned}%
                  </TableCell>
                  <TableCell className="text-center">
                    <span
                      className={`font-semibold ${
                        item.actual < item.planned
                          ? "text-destructive"
                          : "text-success"
                      }`}
                    >
                      {item.actual}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <div
                      className={`flex items-center gap-1.5 ${statusConfig[item.status].className}`}
                    >
                      <StatusIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {statusConfig[item.status].label}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
