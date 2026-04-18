import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SuccessDialog from "@/components/SuccessDialog";
import { notices as initialNotices } from "@/lib/mockData";

const Notices = () => {
  const [noticeList, setNoticeList] = useState(initialNotices);
  const [success, setSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState({ title: "", message: "" });
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleAdd = () => {
    setDialogOpen(false);
    setSuccessMsg({ title: "Notice Published", message: "Notice has been published successfully." });
    setSuccess(true);
  };

  const handleDelete = (id: number) => {
    setNoticeList((prev) => prev.filter((n) => n.id !== id));
    setSuccessMsg({ title: "Notice Deleted", message: "Notice has been removed successfully." });
    setSuccess(true);
  };

  const priorityColors: Record<string, string> = {
    High: "bg-destructive/10 text-destructive",
    Medium: "bg-warning/10 text-warning",
    Low: "bg-secondary/10 text-secondary",
  };

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">Notices</h1>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild><Button className="gap-2"><Plus className="h-4 w-4" /> Add Notice</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Post New Notice</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2"><Label>Title</Label><Input placeholder="Notice title" /></div>
                <div className="space-y-2"><Label>Content</Label><Textarea placeholder="Notice content..." rows={4} /></div>
                <Button className="w-full" onClick={handleAdd}>Publish Notice</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-3">
          {noticeList.map((n) => (
            <div key={n.id} className="flex items-start justify-between rounded-lg border bg-card p-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{n.title}</h3>
                  <span className={`rounded px-2 py-0.5 text-[10px] font-medium ${priorityColors[n.priority]}`}>{n.priority}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{n.content}</p>
                <p className="mt-2 text-xs text-muted-foreground">{n.date}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleDelete(n.id)} className="text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></Button>
            </div>
          ))}
        </div>
      </div>
      <SuccessDialog open={success} onClose={() => setSuccess(false)} title={successMsg.title} message={successMsg.message} />
    </DashboardLayout>
  );
};

export default Notices;
