import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SuccessDialog from "@/components/SuccessDialog";

const SettingsPage = () => {
  const [success, setSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState({ title: "", message: "" });

  const save = (title: string, message: string) => {
    setSuccessMsg({ title, message });
    setSuccess(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-2xl">
        <h1 className="text-xl font-bold text-foreground">Settings</h1>

        <div className="rounded-lg border bg-card p-6 space-y-4">
          <h2 className="font-semibold text-foreground">Profile Information</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label>Full Name</Label><Input defaultValue="Dr. Priya Mehta" /></div>
            <div className="space-y-2"><Label>Email</Label><Input defaultValue="priya.mehta@xyzcollege.edu" /></div>
            <div className="space-y-2"><Label>Department</Label><Input defaultValue="Computer Science & Engineering" /></div>
            <div className="space-y-2"><Label>Employee ID</Label><Input defaultValue="FAC2024012" /></div>
            <div className="space-y-2"><Label>Phone</Label><Input defaultValue="+91 98765 43210" /></div>
            <div className="space-y-2"><Label>Designation</Label><Input defaultValue="Associate Professor" /></div>
          </div>
          <Button onClick={() => save("Profile Updated", "Your profile has been updated successfully.")}>Save Profile</Button>
        </div>

        <div className="rounded-lg border bg-card p-6 space-y-4">
          <h2 className="font-semibold text-foreground">Change Password</h2>
          <div className="space-y-4 max-w-sm">
            <div className="space-y-2"><Label>Current Password</Label><Input type="password" /></div>
            <div className="space-y-2"><Label>New Password</Label><Input type="password" /></div>
            <div className="space-y-2"><Label>Confirm Password</Label><Input type="password" /></div>
          </div>
          <Button onClick={() => save("Password Changed", "Your password has been changed successfully.")}>Update Password</Button>
        </div>
      </div>
      <SuccessDialog open={success} onClose={() => setSuccess(false)} title={successMsg.title} message={successMsg.message} />
    </DashboardLayout>
  );
};

export default SettingsPage;
