import { ReactNode } from "react";
import AppSidebar from "./AppSidebar";
import TopNav from "./TopNav";
import AppFooter from "./AppFooter";
import { SidebarInset, SidebarProvider } from "./ui/sidebar";

const DashboardLayout = ({ children }: { children: ReactNode }) => (
  <SidebarProvider defaultOpen>
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <TopNav />
        <main className="flex-1 animate-fade-in px-4 py-4 sm:px-6 sm:py-6">{children}</main>
        <AppFooter />
      </SidebarInset>
    </div>
  </SidebarProvider>
);

export default DashboardLayout;
