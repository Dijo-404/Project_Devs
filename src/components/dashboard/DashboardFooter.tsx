import { Plane, Info } from "lucide-react";

export function DashboardFooter() {
  return (
    <footer className="bg-card border-t border-border mt-8">
      <div className="container mx-auto px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-primary">
            <Plane className="w-5 h-5" />
            <span className="font-semibold">
              Drone-based automated monitoring for smarter construction management
            </span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Info className="w-4 h-4" />
            <span>Automated Construction Monitoring System v1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
