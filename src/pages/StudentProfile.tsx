import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft, Edit, Download, Send, Printer, ChevronRight, Brain,
  AlertTriangle, Award, FileText, CreditCard, Shield, BookOpen,
  Trophy, Activity, MessageSquare, TrendingUp, User, Phone, Mail,
  Calendar, Droplets, GraduationCap, Building, Hash, Clock
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SuccessDialog from "@/components/SuccessDialog";
import { students, subjects } from "@/lib/mockData";
import studentPlaceholder from "@/assets/student-placeholder.jpg";

// Mock enriched data
const subjectMarks = subjects.slice(0, 6).map((s, i) => ({
  subject: s,
  internal: [28, 25, 30, 22, 27, 24][i] || 25,
  external: [52, 48, 55, 40, 50, 45][i] || 45,
  total: 0,
  grade: "",
}));
subjectMarks.forEach((s) => {
  s.total = s.internal + s.external;
  s.grade = s.total >= 80 ? "A+" : s.total >= 70 ? "A" : s.total >= 60 ? "B+" : s.total >= 50 ? "B" : "C";
});

const attendanceData = [
  { month: "Aug", pct: 88 }, { month: "Sep", pct: 92 }, { month: "Oct", pct: 85 },
  { month: "Nov", pct: 90 }, { month: "Dec", pct: 78 }, { month: "Jan", pct: 87 }, { month: "Feb", pct: 91 },
];

const performanceChartData = [
  { sem: "Sem 1", cgpa: 7.2 }, { sem: "Sem 2", cgpa: 7.5 }, { sem: "Sem 3", cgpa: 7.8 },
  { sem: "Sem 4", cgpa: 8.1 }, { sem: "Sem 5", cgpa: 8.4 },
];

const assignments = [
  { title: "DS Lab Assignment 3", subject: "Data Structures", due: "2026-03-15", status: "Submitted", date: "2026-03-12" },
  { title: "DBMS ER Diagram", subject: "Database Management", due: "2026-03-10", status: "Submitted", date: "2026-03-09" },
  { title: "OS Process Sim", subject: "Operating Systems", due: "2026-03-20", status: "Pending", date: "-" },
  { title: "CN Socket Lab", subject: "Computer Networks", due: "2026-03-25", status: "Pending", date: "-" },
];

const documents = [
  { name: "Aadhar Card", status: "Uploaded" },
  { name: "10th Marksheet", status: "Uploaded" },
  { name: "12th Marksheet", status: "Uploaded" },
  { name: "Transfer Certificate", status: "Uploaded" },
  { name: "College ID Card", status: "Uploaded" },
];

const SectionCard = ({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) => (
  <div className="rounded-lg border bg-card p-5 animate-fade-in">
    <div className="mb-4 flex items-center gap-2">
      <Icon className="h-5 w-5 text-primary" />
      <h3 className="font-semibold text-foreground">{title}</h3>
    </div>
    {children}
  </div>
);

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between border-b border-border/50 py-2 last:border-0">
    <span className="text-sm text-muted-foreground">{label}</span>
    <span className="text-sm font-medium text-foreground">{value}</span>
  </div>
);

const StudentProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [successOpen, setSuccessOpen] = useState(false);
  const [successTitle, setSuccessTitle] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const student = students.find((s) => s.id === Number(id)) || students[0];

  const showSuccess = (title: string, msg: string) => {
    setSuccessTitle(title);
    setSuccessMsg(msg);
    setSuccessOpen(true);
  };

  const cgpa = 8.4;
  const percentage = 79.2;
  const classRank = 5;
  const hasBacklog = student.internalMarks < 65;
  const totalFee = 125000;
  const paidAmount = 95000;
  const pendingAmount = totalFee - paidAmount;
  const aiPrediction = student.attendance >= 85 && student.internalMarks >= 80 ? "green" : student.attendance >= 75 ? "yellow" : "red";
  const scholarshipStatus = aiPrediction === "green" ? "Eligible" : aiPrediction === "yellow" ? "Under Review" : "Not Eligible";

  return (
    <DashboardLayout>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="ghost" onClick={() => navigate("/students")} className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Students
          </Button>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => showSuccess("Profile Edited", "Student profile has been updated successfully.")} className="gap-1.5">
              <Edit className="h-3.5 w-3.5" /> Edit Profile
            </Button>
            <Button variant="outline" size="sm" onClick={() => showSuccess("Promoted", "Student promoted to next semester successfully.")} className="gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" /> Promote to Next Sem
            </Button>
            <Button variant="outline" size="sm" onClick={() => showSuccess("Warning Sent", "Morning warning message sent to student.")} className="gap-1.5">
              <Send className="h-3.5 w-3.5" /> Send Message
            </Button>
            <Button variant="outline" size="sm" onClick={() => showSuccess("Printing", "Print request has been sent.")} className="gap-1.5">
              <Printer className="h-3.5 w-3.5" /> Print Profile
            </Button>
            <Button size="sm" onClick={() => showSuccess("Downloading", "Student profile PDF download started.")} className="gap-1.5">
              <Download className="h-3.5 w-3.5" /> Download PDF
            </Button>
          </div>
        </div>

        {/* Top Profile Card + AI Prediction */}
        <div className="grid gap-4 lg:grid-cols-4">
          {/* Profile Card */}
          <div className="rounded-lg border bg-card p-6 text-center lg:col-span-1">
            <img src={studentPlaceholder} alt="Student" className="mx-auto h-28 w-28 rounded-full border-4 border-primary/20 object-cover" />
            <h2 className="mt-3 text-lg font-bold text-foreground">{student.name}</h2>
            <p className="text-sm text-muted-foreground">{student.rollNo}</p>
            <Badge variant="secondary" className="mt-2">{student.branch}</Badge>
            <div className="mt-4 space-y-1">
              <InfoRow label="Section" value="A" />
              <InfoRow label="Branch" value="CSE" />
              <InfoRow label="Year" value={student.year} />
              <InfoRow label="Semester" value={student.semester} />
              <InfoRow label="Batch" value="2024-2028" />
              <InfoRow label="Admission" value="2024-08-01" />
              <InfoRow label="Email" value={`${student.name.split(" ")[0].toLowerCase()}@cemnagpur.edu`} />
              <InfoRow label="Phone" value="+91 98765 43210" />
              <InfoRow label="Parent Contact" value="+91 98765 12345" />
              <InfoRow label="Blood Group" value="B+" />
            </div>
          </div>

          {/* AI Prediction + Quick Stats */}
          <div className="space-y-4 lg:col-span-3">
            {/* AI Performance Prediction */}
            <div className="rounded-lg border bg-card p-5">
              <div className="mb-3 flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-foreground">AI Performance Prediction</h3>
                <Badge variant="outline" className="ml-auto text-xs">Powered by AI</Badge>
              </div>
              <div className="grid gap-4 sm:grid-cols-4">
                <div className="rounded-md border p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Prediction Status</p>
                  <div className={`mx-auto h-8 w-8 rounded-full flex items-center justify-center ${aiPrediction === "green" ? "bg-green-100 text-green-600" : aiPrediction === "yellow" ? "bg-yellow-100 text-yellow-600" : "bg-red-100 text-red-600"}`}>
                    <div className={`h-4 w-4 rounded-full ${aiPrediction === "green" ? "bg-green-500" : aiPrediction === "yellow" ? "bg-yellow-500" : "bg-red-500"}`} />
                  </div>
                  <p className="mt-1 text-sm font-semibold capitalize text-foreground">{aiPrediction === "green" ? "Excellent" : aiPrediction === "yellow" ? "Average" : "At Risk"}</p>
                </div>
                <div className="rounded-md border p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Scholarship</p>
                  <Award className={`mx-auto h-6 w-6 ${scholarshipStatus === "Eligible" ? "text-green-500" : scholarshipStatus === "Under Review" ? "text-yellow-500" : "text-red-500"}`} />
                  <p className="mt-1 text-sm font-semibold text-foreground">{scholarshipStatus}</p>
                </div>
                <div className="rounded-md border p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">CGPA</p>
                  <p className="text-2xl font-bold text-primary">{cgpa}</p>
                </div>
                <div className="rounded-md border p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Class Rank</p>
                  <p className="text-2xl font-bold text-foreground">#{classRank}</p>
                </div>
              </div>
              <div className="mt-3 rounded-md bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">
                  <strong>AI Insight:</strong> {aiPrediction === "green"
                    ? "Student shows consistent improvement. Recommended for merit scholarship and advanced courses."
                    : aiPrediction === "yellow"
                      ? "Student performance is average. Suggest additional tutoring in weak subjects."
                      : "Student is at risk of academic probation. Immediate counselling and attendance improvement required."}
                </p>
              </div>
            </div>

            {/* Quick stat cards */}
            <div className="grid gap-3 grid-cols-2 sm:grid-cols-5">
              <div className="rounded-lg border bg-card p-3 text-center">
                <p className="text-xs text-muted-foreground">Attendance</p>
                <p className="text-xl font-bold text-foreground">{student.attendance}%</p>
              </div>
              <div className="rounded-lg border bg-card p-3 text-center">
                <p className="text-xs text-muted-foreground">Percentage</p>
                <p className="text-xl font-bold text-foreground">{percentage}%</p>
              </div>
              <div className="rounded-lg border bg-card p-3 text-center">
                <p className="text-xs text-muted-foreground">Backlog</p>
                <p className={`text-xl font-bold ${hasBacklog ? "text-destructive" : "text-secondary"}`}>{hasBacklog ? "Yes" : "No"}</p>
              </div>
              <div className="rounded-lg border bg-card p-3 text-center">
                <p className="text-xs text-muted-foreground">Internal Marks</p>
                <p className="text-xl font-bold text-foreground">{student.internalMarks}</p>
              </div>
              <div className="rounded-lg border bg-card p-3 text-center">
                <p className="text-xs text-muted-foreground">Fee Status</p>
                <p className={`text-xl font-bold ${pendingAmount > 0 ? "text-primary" : "text-secondary"}`}>
                  {pendingAmount > 0 ? "Pending" : "Paid"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Sections */}
        <Tabs defaultValue="performance" className="w-full">
          <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-muted p-1">
            <TabsTrigger value="performance" className="gap-1 text-xs sm:text-sm"><TrendingUp className="h-3.5 w-3.5" /> Performance</TabsTrigger>
            <TabsTrigger value="attendance" className="gap-1 text-xs sm:text-sm"><Clock className="h-3.5 w-3.5" /> Attendance</TabsTrigger>
            <TabsTrigger value="assignments" className="gap-1 text-xs sm:text-sm"><BookOpen className="h-3.5 w-3.5" /> Assignments</TabsTrigger>
            <TabsTrigger value="activities" className="gap-1 text-xs sm:text-sm"><Trophy className="h-3.5 w-3.5" /> Activities</TabsTrigger>
            <TabsTrigger value="discipline" className="gap-1 text-xs sm:text-sm"><Shield className="h-3.5 w-3.5" /> Discipline</TabsTrigger>
            <TabsTrigger value="fees" className="gap-1 text-xs sm:text-sm"><CreditCard className="h-3.5 w-3.5" /> Fees</TabsTrigger>
            <TabsTrigger value="documents" className="gap-1 text-xs sm:text-sm"><FileText className="h-3.5 w-3.5" /> Documents</TabsTrigger>
          </TabsList>

          {/* PERFORMANCE TAB */}
          <TabsContent value="performance" className="space-y-4 mt-4">
            <SectionCard title="Subject-wise Marks" icon={BookOpen}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted">
                      <th className="px-3 py-2 text-left font-semibold">Subject</th>
                      <th className="px-3 py-2 text-center font-semibold">Internal</th>
                      <th className="px-3 py-2 text-center font-semibold">External</th>
                      <th className="px-3 py-2 text-center font-semibold">Total</th>
                      <th className="px-3 py-2 text-center font-semibold">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjectMarks.map((sm) => (
                      <tr key={sm.subject} className="border-b">
                        <td className="px-3 py-2 text-foreground">{sm.subject}</td>
                        <td className="px-3 py-2 text-center text-muted-foreground">{sm.internal}</td>
                        <td className="px-3 py-2 text-center text-muted-foreground">{sm.external}</td>
                        <td className="px-3 py-2 text-center font-medium text-foreground">{sm.total}</td>
                        <td className="px-3 py-2 text-center">
                          <Badge variant={sm.grade.startsWith("A") ? "default" : "secondary"}>{sm.grade}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Overall CGPA</p><p className="text-lg font-bold text-primary">{cgpa}</p></div>
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Percentage</p><p className="text-lg font-bold text-foreground">{percentage}%</p></div>
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Class Rank</p><p className="text-lg font-bold text-foreground">#{classRank}</p></div>
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Backlog</p><p className={`text-lg font-bold ${hasBacklog ? "text-destructive" : "text-secondary"}`}>{hasBacklog ? "Yes" : "No"}</p></div>
              </div>
            </SectionCard>

            <SectionCard title="Performance Trend (CGPA)" icon={TrendingUp}>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="sem" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} domain={[5, 10]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="cgpa" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 5, fill: "hsl(var(--primary))" }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 flex justify-end">
                <Button variant="outline" size="sm" onClick={() => showSuccess("Downloading", "Marksheet download started.")} className="gap-1.5">
                  <Download className="h-3.5 w-3.5" /> Download Marksheet
                </Button>
              </div>
            </SectionCard>
          </TabsContent>

          {/* ATTENDANCE TAB */}
          <TabsContent value="attendance" className="space-y-4 mt-4">
            <SectionCard title="Attendance Overview" icon={Clock}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Overall</p><p className="text-xl font-bold text-foreground">{student.attendance}%</p></div>
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Total Classes</p><p className="text-xl font-bold text-foreground">186</p></div>
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Present</p><p className="text-xl font-bold text-secondary">{Math.round(186 * student.attendance / 100)}</p></div>
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Absent</p><p className="text-xl font-bold text-destructive">{186 - Math.round(186 * student.attendance / 100)}</p></div>
              </div>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} domain={[60, 100]} />
                    <Tooltip />
                    <Bar dataKey="pct" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </SectionCard>

            {student.attendance < 75 && (
              <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                <div>
                  <p className="font-semibold text-destructive">Low Attendance Alert</p>
                  <p className="text-sm text-muted-foreground">Attendance is below 75%. Student may face detention. Batch: 2024-2028</p>
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <Button variant="outline" size="sm" onClick={() => showSuccess("Downloading", "Attendance report download started.")} className="gap-1.5">
                <Download className="h-3.5 w-3.5" /> Download Attendance Report
              </Button>
            </div>
          </TabsContent>

          {/* ASSIGNMENTS TAB */}
          <TabsContent value="assignments" className="space-y-4 mt-4">
            <SectionCard title="Assignments & Submissions" icon={BookOpen}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted">
                      <th className="px-3 py-2 text-left font-semibold">Assignment</th>
                      <th className="px-3 py-2 text-left font-semibold">Subject</th>
                      <th className="px-3 py-2 text-center font-semibold">Due Date</th>
                      <th className="px-3 py-2 text-center font-semibold">Status</th>
                      <th className="px-3 py-2 text-center font-semibold">Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignments.map((a, i) => (
                      <tr key={i} className="border-b">
                        <td className="px-3 py-2 text-foreground">{a.title}</td>
                        <td className="px-3 py-2 text-muted-foreground">{a.subject}</td>
                        <td className="px-3 py-2 text-center text-muted-foreground">{a.due}</td>
                        <td className="px-3 py-2 text-center">
                          <Badge variant={a.status === "Submitted" ? "default" : "destructive"}>{a.status}</Badge>
                        </td>
                        <td className="px-3 py-2 text-center text-muted-foreground">{a.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          </TabsContent>

          {/* ACTIVITIES TAB */}
          <TabsContent value="activities" className="space-y-4 mt-4">
            <SectionCard title="Co-curricular & Extra-curricular" icon={Trophy}>
              <div className="space-y-3">
                {[
                  { label: "Club Membership", value: "Coding Club, Robotics Club", icon: Activity },
                  { label: "Sports Participation", value: "Cricket, Table Tennis", icon: Trophy },
                  { label: "Event Participation", value: "Tech Fest 2025, Hackathon 2026", icon: Award },
                  { label: "Certificates", value: "AWS Cloud Practitioner, NPTEL Python", icon: FileText },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-md border p-3">
                    <item.icon className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </TabsContent>

          {/* DISCIPLINE TAB */}
          <TabsContent value="discipline" className="space-y-4 mt-4">
            <SectionCard title="Discipline & Remarks" icon={Shield}>
              <div className="space-y-3">
                <div className="rounded-md border p-3">
                  <p className="text-sm font-medium text-foreground">Faculty Remark</p>
                  <p className="text-sm text-muted-foreground mt-1">Student is sincere and participates actively in class discussions. Shows good leadership qualities.</p>
                </div>
                <div className="rounded-md border p-3">
                  <p className="text-sm font-medium text-foreground">Behaviour Notes</p>
                  <p className="text-sm text-muted-foreground mt-1">No disciplinary issues reported. Maintains good conduct in lab and classroom.</p>
                </div>
                <div className="rounded-md border p-3">
                  <p className="text-sm font-medium text-foreground">Warning Notices</p>
                  <p className="text-sm text-muted-foreground mt-1">{student.attendance < 75 ? "1 warning issued for low attendance in Nov 2025." : "No warnings issued."}</p>
                </div>
                <div className="rounded-md border p-3">
                  <p className="text-sm font-medium text-foreground">Counselling History</p>
                  <p className="text-sm text-muted-foreground mt-1">Session on 15-Jan-2026: Career guidance and study plan discussion with Dr. Priya Mehta.</p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <Button size="sm" onClick={() => showSuccess("Remark Saved", "Faculty remark has been saved successfully.")} className="gap-1.5">
                  <Edit className="h-3.5 w-3.5" /> Add Remark
                </Button>
              </div>
            </SectionCard>
          </TabsContent>

          {/* FEES TAB */}
          <TabsContent value="fees" className="space-y-4 mt-4">
            <SectionCard title="Fee Status" icon={CreditCard}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Total Fee</p><p className="text-lg font-bold text-foreground">₹{totalFee.toLocaleString()}</p></div>
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Paid Amount</p><p className="text-lg font-bold text-secondary">₹{paidAmount.toLocaleString()}</p></div>
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Pending</p><p className="text-lg font-bold text-primary">₹{pendingAmount.toLocaleString()}</p></div>
                <div className="rounded-md border p-3 text-center"><p className="text-xs text-muted-foreground">Last Payment</p><p className="text-sm font-bold text-foreground">2026-02-15</p></div>
              </div>
              <div className="rounded-md border p-3">
                <p className="text-sm font-medium text-foreground">Payment Status</p>
                <Badge variant={pendingAmount > 0 ? "destructive" : "default"} className="mt-1">
                  {pendingAmount > 0 ? "Partially Paid" : "Fully Paid"}
                </Badge>
              </div>
            </SectionCard>
          </TabsContent>

          {/* DOCUMENTS TAB */}
          <TabsContent value="documents" className="space-y-4 mt-4">
            <SectionCard title="Documents" icon={FileText}>
              <div className="space-y-2">
                {documents.map((doc, i) => (
                  <div key={i} className="flex items-center justify-between rounded-md border p-3">
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <p className="text-sm font-medium text-foreground">{doc.name}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{doc.status}</Badge>
                      <Button variant="ghost" size="sm" onClick={() => showSuccess("Downloading", `${doc.name} download started.`)}>
                        <Download className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-end">
                <Button variant="outline" size="sm" onClick={() => showSuccess("Downloading All", "All documents download started.")} className="gap-1.5">
                  <Download className="h-3.5 w-3.5" /> Download All
                </Button>
              </div>
            </SectionCard>
          </TabsContent>
        </Tabs>
      </div>

      <SuccessDialog open={successOpen} onClose={() => setSuccessOpen(false)} title={successTitle} message={successMsg} />
    </DashboardLayout>
  );
};

export default StudentProfile;
