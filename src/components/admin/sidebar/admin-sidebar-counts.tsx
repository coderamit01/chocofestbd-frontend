import { getAdminNavCounts } from "@/services/admin-nav.service";
import { AdminSidebar } from "./admin-sidebar";

/** Loads the order and payment badges on the server, then renders the sidebar with them. */
export async function AdminSidebarWithCounts() {
  return <AdminSidebar counts={await getAdminNavCounts()} />;
}
