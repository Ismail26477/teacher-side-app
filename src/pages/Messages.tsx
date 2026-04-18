import { useState } from "react";
import { Send, Mail, MailOpen } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import SuccessDialog from "@/components/SuccessDialog";
import { messages } from "@/lib/mockData";

const Messages = () => {
  const [success, setSuccess] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <h1 className="text-xl font-bold text-foreground">Messages</h1>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Inbox */}
          <div className="space-y-2 lg:col-span-2">
            {messages.map((m) => (
              <button key={m.id} onClick={() => setSelected(m.id)} className={`w-full rounded-lg border p-4 text-left transition-colors hover:bg-muted/50 ${selected === m.id ? "border-primary bg-accent" : "bg-card"}`}>
                <div className="flex items-center gap-2">
                  {m.read ? <MailOpen className="h-4 w-4 text-muted-foreground" /> : <Mail className="h-4 w-4 text-primary" />}
                  <span className="text-sm font-semibold text-foreground">{m.from}</span>
                  {!m.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                  <span className="ml-auto text-xs text-muted-foreground">{m.date}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-foreground">{m.subject}</p>
                <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">{m.preview}</p>
              </button>
            ))}
          </div>

          {/* Send */}
          <div className="rounded-lg border bg-card p-5">
            <h3 className="mb-4 font-semibold text-foreground">Send Message</h3>
            <div className="space-y-3">
              <div className="space-y-1"><Label className="text-xs">To</Label><Input placeholder="Recipient" /></div>
              <div className="space-y-1"><Label className="text-xs">Subject</Label><Input placeholder="Subject" /></div>
              <div className="space-y-1"><Label className="text-xs">Message</Label><Textarea placeholder="Type your message..." rows={4} /></div>
              <Button className="w-full gap-2" onClick={() => setSuccess(true)}><Send className="h-4 w-4" /> Send</Button>
            </div>
          </div>
        </div>
      </div>
      <SuccessDialog open={success} onClose={() => setSuccess(false)} title="Message Sent" message="Your message has been sent successfully." />
    </DashboardLayout>
  );
};

export default Messages;
