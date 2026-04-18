import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { students } from "@/lib/mockData";

const Students = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [semFilter, setSemFilter] = useState("all");
  const [page, setPage] = useState(1);
  const perPage = 8;

  const filtered = students.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.toLowerCase().includes(search.toLowerCase());
    const matchSem = semFilter === "all" || s.semester === semFilter;
    return matchSearch && matchSem;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <h1 className="text-lg font-bold text-foreground sm:text-xl">Students Management</h1>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by name or roll number..." className="pl-9" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <Select value={semFilter} onValueChange={(v) => { setSemFilter(v); setPage(1); }}>
            <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="Filter Semester" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Semesters</SelectItem>
              {["1st","3rd","5th","7th"].map((s) => <SelectItem key={s} value={s}>{s} Semester</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="min-w-[760px] w-full text-sm">
            <thead>
              <tr className="border-b bg-muted">
                <th className="px-4 py-3 text-left font-semibold text-foreground">Roll No</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Student Name</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Branch</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Year/Sem</th>
                <th className="px-4 py-3 text-center font-semibold text-foreground">Attendance %</th>
                <th className="px-4 py-3 text-center font-semibold text-foreground">Int. Marks</th>
                <th className="px-4 py-3 text-center font-semibold text-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((s) => (
                <tr key={s.id} className="border-b transition-colors hover:bg-muted/50">
                  <td className="px-4 py-3 font-medium text-foreground">{s.rollNo}</td>
                  <td className="px-4 py-3 text-foreground">{s.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.branch}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.year} / {s.semester}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${s.attendance >= 85 ? "bg-secondary/10 text-secondary" : s.attendance >= 75 ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"}`}>
                      {s.attendance}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center font-medium text-foreground">{s.internalMarks}</td>
                  <td className="px-4 py-3 text-center">
                    <Button size="sm" variant="outline" onClick={() => navigate(`/students/${s.id}`)}>View</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
            {Array.from({ length: totalPages }, (_, i) => (
              <Button key={i} variant={page === i + 1 ? "default" : "outline"} size="sm" onClick={() => setPage(i + 1)}>{i + 1}</Button>
            ))}
            <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Students;
