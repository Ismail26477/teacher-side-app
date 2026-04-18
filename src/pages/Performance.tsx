import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, AlertTriangle, Trophy } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { performanceData, students } from "@/lib/mockData";

const topStudents = [...students].sort((a, b) => b.internalMarks - a.internalMarks).slice(0, 5);
const lowPerformers = students.filter((s) => s.internalMarks < 65 || s.attendance < 75);

const Performance = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-foreground">Performance Analytics</h1>

      <div className="rounded-lg border bg-card p-5">
        <div className="mb-4 flex items-center gap-2"><TrendingUp className="h-5 w-5 text-primary" /><h3 className="font-semibold text-foreground">Class Performance Trend</h3></div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} domain={[50, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="avg" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border bg-card p-5">
          <div className="mb-3 flex items-center gap-2"><Trophy className="h-5 w-5 text-warning" /><h3 className="font-semibold text-foreground">Top 5 Students</h3></div>
          <div className="space-y-2">
            {topStudents.map((s, i) => (
              <div key={s.id} className="flex items-center justify-between rounded-md border p-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
                  <div><p className="text-sm font-medium text-foreground">{s.name}</p><p className="text-xs text-muted-foreground">{s.rollNo}</p></div>
                </div>
                <span className="text-sm font-semibold text-foreground">{s.internalMarks}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border bg-card p-5">
          <div className="mb-3 flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-destructive" /><h3 className="font-semibold text-foreground">Low Performance Alerts</h3></div>
          {lowPerformers.length === 0 ? (
            <p className="text-sm text-muted-foreground">No alerts at this time.</p>
          ) : (
            <div className="space-y-2">
              {lowPerformers.map((s) => (
                <div key={s.id} className="rounded-md border border-destructive/20 bg-destructive/5 p-3">
                  <p className="text-sm font-medium text-foreground">{s.name} ({s.rollNo})</p>
                  <p className="text-xs text-muted-foreground">
                    {s.attendance < 75 && `Attendance: ${s.attendance}% `}
                    {s.internalMarks < 65 && `Marks: ${s.internalMarks}`}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  </DashboardLayout>
);

export default Performance;
