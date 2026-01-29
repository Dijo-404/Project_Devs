import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const progressData = [
  { week: "Week 1", planned: 15, actual: 10 },
  { week: "Week 2", planned: 35, actual: 25 },
  { week: "Week 3", planned: 55, actual: 45 },
  { week: "Week 4", planned: 70, actual: 62 },
];

export function ProgressChart() {
  return (
    <div className="dashboard-card animate-fade-up" style={{ animationDelay: "400ms" }}>
      <h3 className="section-title mb-4">Progress Over Time</h3>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={progressData}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="week"
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              axisLine={{ stroke: "hsl(var(--border))" }}
            />
            <YAxis
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              axisLine={{ stroke: "hsl(var(--border))" }}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                boxShadow: "var(--shadow-md)",
              }}
              labelStyle={{ color: "hsl(var(--foreground))", fontWeight: 600 }}
              formatter={(value: number) => [`${value}%`]}
            />
            <Legend
              wrapperStyle={{ paddingTop: "10px" }}
              formatter={(value) => (
                <span style={{ color: "hsl(var(--foreground))", fontSize: "12px" }}>
                  {value === "planned" ? "Planned Progress" : "Actual Progress"}
                </span>
              )}
            />
            <Line
              type="monotone"
              dataKey="planned"
              stroke="hsl(var(--chart-primary))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--chart-primary))", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="hsl(var(--chart-secondary))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--chart-secondary))", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
