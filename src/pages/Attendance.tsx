import { useState } from "react";
import { format } from "date-fns";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import SuccessDialog from "@/components/SuccessDialog";
import { classAttendance } from "@/lib/mockData";

const Attendance = () => {
  const [selectedClass, setSelectedClass] = useState("CSE-5A");
  const [date, setDate] = useState<Date>(new Date());
  const [attendance, setAttendance] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    classAttendance.forEach((s) => { init[s.rollNo] = s.present; });
    return init;
  });
  const [success, setSuccess] = useState(false);

  const filtered = classAttendance.filter((s) => s.name === selectedClass);

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <h1 className="text-xl font-bold text-foreground">Mark Attendance</h1>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              {["CSE-5A","CSE-3A","CSE-7A","CSE-1A"].map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn("w-48 justify-start text-left font-normal", !date && "text-muted-foreground")}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={date} onSelect={(d) => d && setDate(d)} className="p-3 pointer-events-auto" />
            </PopoverContent>
          </Popover>
        </div>

        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-sm">
            <thead><tr className="border-b bg-muted"><th className="px-4 py-3 text-left font-semibold">Roll No</th><th className="px-4 py-3 text-left font-semibold">Student Name</th><th className="px-4 py-3 text-center font-semibold">Status</th></tr></thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.rollNo} className="border-b">
                  <td className="px-4 py-3 font-medium text-foreground">{s.rollNo}</td>
                  <td className="px-4 py-3 text-foreground">{s.student}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="inline-flex rounded-md border">
                      <button onClick={() => setAttendance((p) => ({ ...p, [s.rollNo]: true }))} className={cn("px-4 py-1.5 text-xs font-medium transition-colors rounded-l-md", attendance[s.rollNo] ? "bg-secondary text-secondary-foreground" : "text-muted-foreground hover:bg-muted")}>Present</button>
                      <button onClick={() => setAttendance((p) => ({ ...p, [s.rollNo]: false }))} className={cn("px-4 py-1.5 text-xs font-medium transition-colors rounded-r-md", !attendance[s.rollNo] ? "bg-destructive text-destructive-foreground" : "text-muted-foreground hover:bg-muted")}>Absent</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Button onClick={() => setSuccess(true)}>Submit Attendance</Button>
      </div>
      <SuccessDialog open={success} onClose={() => setSuccess(false)} title="Attendance Saved" message="Attendance has been saved successfully." />
    </DashboardLayout>
  );
};

export default Attendance;
