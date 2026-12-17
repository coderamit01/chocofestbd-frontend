import { Suspense, type ReactNode } from "react";
import { MobileBottomNav } from "@/components/admin/mobile-nav/mobile-bottom-nav";
import { AdminSidebar } from "@/components/admin/sidebar/admin-sidebar";
import { AdminSidebarWithCounts } from "@/components/admin/sidebar/admin-sidebar-counts";
import { AdminTopbar } from "@/components/admin/topbar/admin-topbar";
import { AppToaster } from "@/components/shared/app-toaster";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      {/* Show the sidebar right away; the badges appear once the counts load */}
      <Suspense fallback={<AdminSidebar />}>
        <AdminSidebarWithCounts />
      </Suspense>
      <SidebarInset className="min-w-0">
        <Suspense>
          <AdminTopbar />
        </Suspense>
        <main className="mx-auto flex w-full max-w-370 flex-1 flex-col gap-6 px-8 pt-6 pb-10 text-body max-[900px]:gap-4 max-[900px]:px-4 max-[900px]:pb-29">
          <Suspense>{children}</Suspense>
        </main>
        <Suspense>
          <MobileBottomNav />
        </Suspense>
      </SidebarInset>
      <AppToaster />
    </SidebarProvider>
  );
}
