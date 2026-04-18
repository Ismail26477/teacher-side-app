import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  variant?: "default" | "primary" | "secondary" | "warning";
}

const variants = {
  default: "bg-card",
  primary: "bg-accent",
  secondary: "bg-secondary/10",
  warning: "bg-warning/10",
};

const iconVariants = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  warning: "bg-warning text-warning-foreground",
};

const StatCard = ({ title, value, icon: Icon, trend, variant = "default" }: StatCardProps) => (
  <div className={cn("rounded-lg border p-5 animate-slide-up", variants[variant])}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
        {trend && <p className="mt-1 text-xs text-success font-medium">{trend}</p>}
      </div>
      <div className={cn("flex h-11 w-11 items-center justify-center rounded-lg", iconVariants[variant])}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </div>
);

export default StatCard;
