import { useState } from "react";
import { Plus } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SuccessDialog from "@/components/SuccessDialog";
import { exams, subjects } from "@/lib/mockData";

const Exams = () => {
  const [success, setSuccess] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">Examinations</h1>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild><Button className="gap-2"><Plus className="h-4 w-4" /> Add Exam</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Schedule New Exam</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2"><Label>Exam Name</Label><Input placeholder="Mid Semester Exam" /></div>
                <div className="space-y-2"><Label>Subject</Label>
                  <Select><SelectTrigger><SelectValue placeholder="Select subject" /></SelectTrigger><SelectContent>{subjects.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select>
                </div>
                <div className="space-y-2"><Label>Date</Label><Input type="date" /></div>
                <div className="space-y-2"><Label>Time</Label><Input type="time" /></div>
                <div className="space-y-2"><Label>Room</Label><Input placeholder="Hall A" /></div>
                <Button className="w-full" onClick={() => { setDialogOpen(false); setSuccess(true); }}>Schedule Exam</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-sm">
            <thead><tr className="border-b bg-muted"><th className="px-4 py-3 text-left font-semibold">Exam</th><th className="px-4 py-3 text-left font-semibold">Subject</th><th className="px-4 py-3 text-center font-semibold">Date</th><th className="px-4 py-3 text-center font-semibold">Time</th><th className="px-4 py-3 text-center font-semibold">Room</th><th className="px-4 py-3 text-center font-semibold">Status</th></tr></thead>
            <tbody>
              {exams.map((e) => (
                <tr key={e.id} className="border-b">
                  <td className="px-4 py-3 font-medium text-foreground">{e.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{e.subject}</td>
                  <td className="px-4 py-3 text-center text-muted-foreground">{e.date}</td>
                  <td className="px-4 py-3 text-center text-muted-foreground">{e.time}</td>
                  <td className="px-4 py-3 text-center text-foreground">{e.room}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${e.status === "Completed" ? "bg-secondary/10 text-secondary" : e.status === "Upcoming" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>{e.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <SuccessDialog open={success} onClose={() => setSuccess(false)} title="Exam Scheduled" message="Exam has been scheduled successfully." />
    </DashboardLayout>
  );
};

export default Exams;
