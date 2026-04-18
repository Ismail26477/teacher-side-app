import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

interface SuccessDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

const SuccessDialog = ({ open, onClose, title, message }: SuccessDialogProps) => (
  <Dialog open={open} onOpenChange={onClose}>
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
          <CheckCircle className="h-8 w-8 text-success" />
        </div>
        <DialogTitle className="text-center text-xl">{title}</DialogTitle>
        <DialogDescription className="text-center">{message}</DialogDescription>
      </DialogHeader>
      <div className="flex justify-center pt-2">
        <Button onClick={onClose}>OK</Button>
      </div>
    </DialogContent>
  </Dialog>
);

export default SuccessDialog;
