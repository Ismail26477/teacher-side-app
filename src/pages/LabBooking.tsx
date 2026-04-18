import { useState } from "react";
import { Plus, FlaskConical, Clock, MapPin, CheckCircle2, Calendar } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SuccessDialog from "@/components/SuccessDialog";

const labs = [
  { id: 1, name: "Computer Lab 1", location: "Block A, Room 201", capacity: 60, status: "Available" },
  { id: 2, name: "Computer Lab 2", location: "Block A, Room 202", capacity: 40, status: "Booked" },
  { id: 3, name: "Electronics Lab", location: "Block B, Room 105", capacity: 30, status: "Available" },
  { id: 4, name: "Physics Lab", location: "Block C, Room 301", capacity: 35, status: "Maintenance" },
  { id: 5, name: "Chemistry Lab", location: "Block C, Room 302", capacity: 30, status: "Available" },
  { id: 6, name: "Network Lab", location: "Block A, Room 305", capacity: 25, status: "Booked" },
];

const bookings = [
  { id: 1, lab: "Computer Lab 1", date: "2026-03-25", time: "10:00 - 12:00", purpose: "Data Structures Practical", status: "Confirmed" },
  { id: 2, lab: "Electronics Lab", date: "2026-03-26", time: "14:00 - 16:00", purpose: "Circuit Design Lab", status: "Confirmed" },
  { id: 3, lab: "Computer Lab 2", date: "2026-03-27", time: "09:00 - 11:00", purpose: "DBMS Lab Session", status: "Pending" },
  { id: 4, lab: "Network Lab", date: "2026-03-28", time: "11:00 - 13:00", purpose: "Networking Practical", status: "Cancelled" },
];

const timeSlots = ["09:00 - 11:00", "11:00 - 13:00", "14:00 - 16:00", "16:00 - 18:00"];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type ScheduleStatus = "booked" | "available" | "maintenance";

const schedule: Record<string, Record<string, ScheduleStatus>> = {
  "Computer Lab 1":   { "Mon 09-11": "booked", "Mon 11-13": "available", "Mon 14-16": "booked", "Mon 16-18": "available", "Tue 09-11": "available", "Tue 11-13": "booked", "Tue 14-16": "available", "Tue 16-18": "available", "Wed 09-11": "booked", "Wed 11-13": "available", "Wed 14-16": "available", "Wed 16-18": "booked", "Thu 09-11": "available", "Thu 11-13": "available", "Thu 14-16": "booked", "Thu 16-18": "available", "Fri 09-11": "booked", "Fri 11-13": "booked", "Fri 14-16": "available", "Fri 16-18": "available", "Sat 09-11": "available", "Sat 11-13": "available", "Sat 14-16": "available", "Sat 16-18": "available" },
  "Computer Lab 2":   { "Mon 09-11": "available", "Mon 11-13": "booked", "Mon 14-16": "available", "Mon 16-18": "booked", "Tue 09-11": "booked", "Tue 11-13": "available", "Tue 14-16": "booked", "Tue 16-18": "available", "Wed 09-11": "available", "Wed 11-13": "booked", "Wed 14-16": "booked", "Wed 16-18": "available", "Thu 09-11": "booked", "Thu 11-13": "available", "Thu 14-16": "available", "Thu 16-18": "booked", "Fri 09-11": "available", "Fri 11-13": "available", "Fri 14-16": "booked", "Fri 16-18": "available", "Sat 09-11": "available", "Sat 11-13": "available", "Sat 14-16": "available", "Sat 16-18": "available" },
  "Electronics Lab":  { "Mon 09-11": "available", "Mon 11-13": "available", "Mon 14-16": "booked", "Mon 16-18": "available", "Tue 09-11": "available", "Tue 11-13": "booked", "Tue 14-16": "available", "Tue 16-18": "available", "Wed 09-11": "booked", "Wed 11-13": "available", "Wed 14-16": "available", "Wed 16-18": "booked", "Thu 09-11": "available", "Thu 11-13": "available", "Thu 14-16": "available", "Thu 16-18": "available", "Fri 09-11": "booked", "Fri 11-13": "available", "Fri 14-16": "available", "Fri 16-18": "available", "Sat 09-11": "available", "Sat 11-13": "available", "Sat 14-16": "available", "Sat 16-18": "available" },
  "Physics Lab":      { "Mon 09-11": "maintenance", "Mon 11-13": "maintenance", "Mon 14-16": "maintenance", "Mon 16-18": "maintenance", "Tue 09-11": "maintenance", "Tue 11-13": "maintenance", "Tue 14-16": "maintenance", "Tue 16-18": "maintenance", "Wed 09-11": "maintenance", "Wed 11-13": "maintenance", "Wed 14-16": "maintenance", "Wed 16-18": "maintenance", "Thu 09-11": "maintenance", "Thu 11-13": "maintenance", "Thu 14-16": "maintenance", "Thu 16-18": "maintenance", "Fri 09-11": "maintenance", "Fri 11-13": "maintenance", "Fri 14-16": "maintenance", "Fri 16-18": "maintenance", "Sat 09-11": "maintenance", "Sat 11-13": "maintenance", "Sat 14-16": "maintenance", "Sat 16-18": "maintenance" },
  "Chemistry Lab":    { "Mon 09-11": "available", "Mon 11-13": "booked", "Mon 14-16": "available", "Mon 16-18": "available", "Tue 09-11": "booked", "Tue 11-13": "available", "Tue 14-16": "available", "Tue 16-18": "booked", "Wed 09-11": "available", "Wed 11-13": "available", "Wed 14-16": "booked", "Wed 16-18": "available", "Thu 09-11": "available", "Thu 11-13": "booked", "Thu 14-16": "available", "Thu 16-18": "available", "Fri 09-11": "available", "Fri 11-13": "available", "Fri 14-16": "available", "Fri 16-18": "booked", "Sat 09-11": "available", "Sat 11-13": "available", "Sat 14-16": "available", "Sat 16-18": "available" },
  "Network Lab":      { "Mon 09-11": "booked", "Mon 11-13": "booked", "Mon 14-16": "available", "Mon 16-18": "available", "Tue 09-11": "available", "Tue 11-13": "booked", "Tue 14-16": "booked", "Tue 16-18": "available", "Wed 09-11": "available", "Wed 11-13": "available", "Wed 14-16": "booked", "Wed 16-18": "booked", "Thu 09-11": "booked", "Thu 11-13": "available", "Thu 14-16": "available", "Thu 16-18": "available", "Fri 09-11": "available", "Fri 11-13": "booked", "Fri 14-16": "available", "Fri 16-18": "available", "Sat 09-11": "available", "Sat 11-13": "available", "Sat 14-16": "available", "Sat 16-18": "available" },
};

const slotLabels = ["09-11", "11-13", "14-16", "16-18"];

const cellColor = (s: ScheduleStatus) =>
  s === "booked" ? "bg-primary/15 text-primary border-primary/20" :
  s === "maintenance" ? "bg-muted text-muted-foreground border-border" :
  "bg-secondary/10 text-secondary border-secondary/20";

const LabBooking = () => {
  const [success, setSuccess] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedLab, setSelectedLab] = useState(labs[0].name);

  const handleBook = () => {
    setDialogOpen(false);
    setSuccess(true);
  };

  const statusColor = (s: string) =>
    s === "Available" ? "bg-secondary/10 text-secondary" :
    s === "Booked" || s === "Confirmed" ? "bg-primary/10 text-primary" :
    s === "Pending" ? "bg-yellow-100 text-yellow-700" :
    "bg-muted text-muted-foreground";

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">Lab Booking</h1>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2"><Plus className="h-4 w-4" /> Book Lab</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Book a Lab</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label>Lab</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select lab" /></SelectTrigger>
                    <SelectContent>
                      {labs.filter(l => l.status === "Available").map(l => (
                        <SelectItem key={l.id} value={l.name}>{l.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2"><Label>Date</Label><Input type="date" /></div>
                <div className="space-y-2">
                  <Label>Time Slot</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select time slot" /></SelectTrigger>
                    <SelectContent>
                      {timeSlots.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2"><Label>Purpose</Label><Input placeholder="e.g. DBMS Practical" /></div>
                <Button className="w-full" onClick={handleBook}>Confirm Booking</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="labs">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="labs">Labs</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
          </TabsList>

          {/* Labs Tab */}
          <TabsContent value="labs" className="mt-4">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
              {labs.map(lab => (
                <div key={lab.id} className="rounded-lg border bg-card p-3 sm:p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <FlaskConical className="h-4 w-4 text-primary" />
                    </div>
                    <span className={`rounded px-2 py-0.5 text-[10px] font-medium ${statusColor(lab.status)}`}>{lab.status}</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground leading-tight">{lab.name}</p>
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1"><MapPin className="h-3 w-3" />{lab.location}</div>
                    <div className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3" />Capacity: {lab.capacity}</div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="mt-4">
            <div className="overflow-x-auto rounded-lg border bg-card">
              <table className="w-full min-w-[600px] text-sm">
                <thead>
                  <tr className="border-b bg-muted">
                    <th className="px-4 py-3 text-left font-semibold">Lab</th>
                    <th className="px-4 py-3 text-left font-semibold">Date</th>
                    <th className="px-4 py-3 text-left font-semibold">Time</th>
                    <th className="px-4 py-3 text-left font-semibold">Purpose</th>
                    <th className="px-4 py-3 text-center font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id} className="border-b last:border-0">
                      <td className="px-4 py-3 font-medium text-foreground">{b.lab}</td>
                      <td className="px-4 py-3 text-muted-foreground">{b.date}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{b.time}</span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{b.purpose}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${statusColor(b.status)}`}>{b.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule" className="mt-4 space-y-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-primary" />
              <Select value={selectedLab} onValueChange={setSelectedLab}>
                <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {labs.map(l => <SelectItem key={l.id} value={l.name}>{l.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="overflow-x-auto rounded-lg border bg-card">
              <table className="w-full min-w-[500px] text-xs sm:text-sm">
                <thead>
                  <tr className="border-b bg-muted">
                    <th className="px-3 py-2.5 text-left font-semibold">Day</th>
                    {slotLabels.map(s => (
                      <th key={s} className="px-2 py-2.5 text-center font-semibold">{s}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {days.map(day => (
                    <tr key={day} className="border-b last:border-0">
                      <td className="px-3 py-2.5 font-medium text-foreground">{day}</td>
                      {slotLabels.map(slot => {
                        const key = `${day} ${slot}`;
                        const st = schedule[selectedLab]?.[key] || "available";
                        return (
                          <td key={slot} className="px-2 py-2">
                            <span className={`block rounded border px-1.5 py-1 text-center text-[10px] font-medium capitalize ${cellColor(st)}`}>
                              {st}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-secondary/20 border border-secondary/30" /> Available</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-primary/20 border border-primary/30" /> Booked</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-muted border border-border" /> Maintenance</span>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      <SuccessDialog open={success} onClose={() => setSuccess(false)} title="Lab Booked" message="Your lab has been booked successfully." />
    </DashboardLayout>
  );
};

export default LabBooking;
