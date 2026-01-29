interface ProgressComparisonProps {
  planned: number;
  actual: number;
}

export function ProgressComparison({ planned, actual }: ProgressComparisonProps) {
  const variance = actual - planned;

  return (
    <div className="dashboard-card animate-fade-up" style={{ animationDelay: "200ms" }}>
      <h3 className="section-title mb-6">Progress Comparison</h3>

      <div className="space-y-6">
        {/* Planned Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-muted-foreground">Planned Progress</span>
            <span className="font-semibold text-foreground">{planned}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill progress-fill-primary"
              style={{ width: `${planned}%` }}
            />
          </div>
        </div>

        {/* Actual Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-muted-foreground">Actual Progress</span>
            <span className="font-semibold text-foreground">{actual}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill progress-fill-accent"
              style={{ width: `${actual}%` }}
            />
          </div>
        </div>

        {/* Variance Indicator */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-sm font-medium text-muted-foreground">Schedule Variance</span>
          <span
            className={`text-sm font-bold ${
              variance >= 0 ? "text-success" : "text-destructive"
            }`}
          >
            {variance >= 0 ? "+" : ""}
            {variance}%
          </span>
        </div>
      </div>
    </div>
  );
}
