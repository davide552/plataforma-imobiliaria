import { DashboardNavbar } from "@/components/layout/dashboard-navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <DashboardNavbar />
      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  );
}
