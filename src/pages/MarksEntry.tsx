import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SuccessDialog from "@/components/SuccessDialog";
import { students, subjects } from "@/lib/mockData";

const MarksEntry = () => {
  const [subject, setSubject] = useState(subjects[0]);
  const [success, setSuccess] = useState(false);

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <h1 className="text-xl font-bold text-foreground">Marks Entry</h1>
        <Select value={subject} onValueChange={setSubject}>
          <SelectTrigger className="w-64"><SelectValue /></SelectTrigger>
          <SelectContent>{subjects.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
        </Select>

        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-sm">
            <thead><tr className="border-b bg-muted"><th className="px-4 py-3 text-left font-semibold">Roll No</th><th className="px-4 py-3 text-left font-semibold">Student Name</th><th className="px-4 py-3 text-center font-semibold">Internal (Max 40)</th><th className="px-4 py-3 text-center font-semibold">External (Max 60)</th></tr></thead>
            <tbody>
              {students.slice(0, 8).map((s) => (
                <tr key={s.id} className="border-b">
                  <td className="px-4 py-3 font-medium text-foreground">{s.rollNo}</td>
                  <td className="px-4 py-3 text-foreground">{s.name}</td>
                  <td className="px-4 py-3 text-center"><Input type="number" className="mx-auto w-20 text-center" defaultValue={s.internalMarks > 40 ? 35 : s.internalMarks} /></td>
                  <td className="px-4 py-3 text-center"><Input type="number" className="mx-auto w-20 text-center" defaultValue={Math.floor(Math.random() * 20) + 35} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Button onClick={() => setSuccess(true)}>Save Marks</Button>
      </div>
      <SuccessDialog open={success} onClose={() => setSuccess(false)} title="Marks Saved" message="Marks have been saved successfully." />
    </DashboardLayout>
  );
};

export default MarksEntry;
