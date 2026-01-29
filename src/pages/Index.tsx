import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { ProgressComparison } from "@/components/dashboard/ProgressComparison";
import { ConstructionHeatmap } from "@/components/dashboard/ConstructionHeatmap";
import { ModelViewer } from "@/components/dashboard/ModelViewer";
import { ProgressChart } from "@/components/dashboard/ProgressChart";
import { ScheduleTable } from "@/components/dashboard/ScheduleTable";
import { AlertsPanel } from "@/components/dashboard/AlertsPanel";
import { DashboardFooter } from "@/components/dashboard/DashboardFooter";
import { Target, Calendar, TrendingDown, MapPin } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        projectTitle="Automated Construction Progress Monitoring using Drone Photogrammetry"
        siteName="Smart City Construction Site – Phase 2"
        lastScanDate="20 Jan 2026"
        status="slight-delay"
      />

      <main className="container mx-auto px-4 md:px-6 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Overall Completion"
            value={62}
            suffix="%"
            icon={Target}
            trend="neutral"
            delay={0}
          />
          <StatCard
            title="Planned Completion"
            value={70}
            suffix="%"
            icon={Calendar}
            trend="neutral"
            delay={100}
          />
          <StatCard
            title="Schedule Variance"
            value={-8}
            suffix="%"
            icon={TrendingDown}
            trend="negative"
            delay={200}
          />
          <StatCard
            title="Active Zones"
            value={5}
            icon={MapPin}
            trend="positive"
            delay={300}
          />
        </div>

        {/* Progress Comparison */}
        <div className="mb-6">
          <ProgressComparison planned={70} actual={62} />
        </div>

        {/* Map and 3D Model Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ConstructionHeatmap />
          <ModelViewer />
        </div>

        {/* Chart and Table Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ProgressChart />
          <ScheduleTable />
        </div>

        {/* Alerts Panel */}
        <div className="mb-6">
          <AlertsPanel />
        </div>
      </main>

      <DashboardFooter />
    </div>
  );
};

export default Index;
