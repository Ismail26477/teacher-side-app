import { Users, BookOpen, GraduationCap, ClipboardCheck, Bell, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import { performanceData, notices } from "@/lib/mockData";
import campusBanner from "@/assets/campus-banner.jpg";

const Dashboard = () => (
  <DashboardLayout>
    <div className="space-y-5 sm:space-y-6">
      {/* Banner */}
      <div className="relative h-44 overflow-hidden rounded-xl sm:h-48">
        <img src={campusBanner} alt="CEM Nagpur Campus" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-foreground/20" />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:left-0 sm:p-6">
          <h1 className="text-xl font-bold text-card sm:text-2xl">Welcome back, Dr. Priya Mehta</h1>
          <p className="text-xs text-card/80 sm:text-sm">Computer Science & Engineering Department</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard title="Total Students" value={248} icon={Users} variant="primary" trend="+12 this semester" />
        <StatCard title="Classes Assigned" value={6} icon={BookOpen} variant="secondary" />
        <StatCard title="Upcoming Exams" value={3} icon={GraduationCap} variant="warning" />
        <StatCard title="Avg. Attendance" value="84%" icon={ClipboardCheck} variant="default" trend="+2.3% from last month" />
      </div>

      {/* Chart + Notifications */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border bg-card p-4 animate-slide-up sm:p-5 lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Student Performance Overview</h3>
          </div>
          <div className="h-56 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(var(--border))", fontSize: 13 }} />
                <Bar dataKey="avg" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-4 animate-slide-up sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Recent Notices</h3>
          </div>
          <div className="space-y-3">
            {notices.slice(0, 3).map((n) => (
              <div key={n.id} className="rounded-md border p-3">
                <p className="text-sm font-medium text-foreground">{n.title}</p>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{n.content}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">{n.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
);

export default Dashboard;
