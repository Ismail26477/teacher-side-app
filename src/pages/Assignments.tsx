import { useState } from "react";
import { Plus } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SuccessDialog from "@/components/SuccessDialog";
import { assignments, subjects } from "@/lib/mockData";

const Assignments = () => {
  const [success, setSuccess] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleUpload = () => {
    setDialogOpen(false);
    setSuccess(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">Assignments</h1>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild><Button className="gap-2"><Plus className="h-4 w-4" /> Upload Assignment</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Upload New Assignment</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2"><Label>Title</Label><Input placeholder="Assignment title" /></div>
                <div className="space-y-2"><Label>Subject</Label>
                  <Select><SelectTrigger><SelectValue placeholder="Select subject" /></SelectTrigger><SelectContent>{subjects.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select>
                </div>
                <div className="space-y-2"><Label>Due Date</Label><Input type="date" /></div>
                <div className="space-y-2"><Label>File</Label><Input type="file" /></div>
                <Button className="w-full" onClick={handleUpload}>Upload</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-sm">
            <thead><tr className="border-b bg-muted"><th className="px-4 py-3 text-left font-semibold">Title</th><th className="px-4 py-3 text-left font-semibold">Subject</th><th className="px-4 py-3 text-center font-semibold">Due Date</th><th className="px-4 py-3 text-center font-semibold">Submissions</th><th className="px-4 py-3 text-center font-semibold">Status</th></tr></thead>
            <tbody>
              {assignments.map((a) => (
                <tr key={a.id} className="border-b">
                  <td className="px-4 py-3 font-medium text-foreground">{a.title}</td>
                  <td className="px-4 py-3 text-muted-foreground">{a.subject}</td>
                  <td className="px-4 py-3 text-center text-muted-foreground">{a.dueDate}</td>
                  <td className="px-4 py-3 text-center text-foreground">{a.submissions}/{a.total}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${a.status === "Completed" ? "bg-secondary/10 text-secondary" : a.status === "Active" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>{a.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <SuccessDialog open={success} onClose={() => setSuccess(false)} title="Assignment Uploaded" message="Assignment has been uploaded successfully." />
    </DashboardLayout>
  );
};

export default Assignments;
