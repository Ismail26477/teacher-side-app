import {
  LayoutDashboard, Users, ClipboardCheck, PenLine, BarChart3,
  FileText, GraduationCap, Bell, MessageSquare, Settings, LogOut, FlaskConical
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { title: "Students", icon: Users, path: "/students" },
  { title: "Attendance", icon: ClipboardCheck, path: "/attendance" },
  { title: "Marks Entry", icon: PenLine, path: "/marks-entry" },
  { title: "Performance", icon: BarChart3, path: "/performance" },
  { title: "Assignments", icon: FileText, path: "/assignments" },
  { title: "Exams", icon: GraduationCap, path: "/exams" },
  { title: "Lab Booking", icon: FlaskConical, path: "/lab-booking" },
  { title: "Notices", icon: Bell, path: "/notices" },
  { title: "Messages", icon: MessageSquare, path: "/messages" },
  { title: "Settings", icon: Settings, path: "/settings" },
];

const AppSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobile, setOpenMobile, state } = useSidebar();
  const collapsed = state === "collapsed";

  const isActiveRoute = (path: string) =>
    path === "/dashboard"
      ? location.pathname === path
      : location.pathname === path || location.pathname.startsWith(`${path}/`);

  const handleNavAction = () => {
    if (isMobile) setOpenMobile(false);
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border px-3 py-4">
        <div className="flex min-h-10 items-center gap-3 overflow-hidden px-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-bold text-sidebar-accent-foreground">CEM Nagpur</p>
              <p className="truncate text-[11px] text-sidebar-foreground/80">College Management System</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton asChild isActive={isActiveRoute(item.path)} tooltip={item.title}>
                    <NavLink to={item.path} onClick={handleNavAction} className="gap-3">
                      <item.icon className="h-4 w-4 shrink-0" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => {
                handleNavAction();
                navigate("/login");
              }}
              tooltip="Logout"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
