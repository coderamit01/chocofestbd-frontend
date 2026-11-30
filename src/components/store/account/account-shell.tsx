import { Suspense, type ReactNode } from "react";
import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { PageContainer } from "@/components/store/ui/page-container";
import { ACCOUNT_TABS } from "@/config/store-account";
import { getAccountProfile, getMyOrders } from "@/services/store-account.service";
import { AccountNav } from "./account-nav";
import { AccountProfileCard } from "./account-profile-card";

async function AccountSidebar() {
  const profile = await getAccountProfile();
  const orders = profile ? await getMyOrders() : [];

  return (
    <>
      {profile && <AccountProfileCard profile={profile} />}
      <AccountNav tabs={ACCOUNT_TABS} orderCount={orders.length} signedIn={Boolean(profile)} />
    </>
  );
}

export function AccountShell({ children }: { children: ReactNode }) {
  return (
    <PageContainer page>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "My account" }]} />
      <div className="grid grid-cols-[280px_1fr] items-start gap-6 pt-2.5 max-[900px]:grid-cols-1">
        <aside className="sticky top-[calc(var(--store-header-h)+16px)] flex flex-col gap-2.5 max-[900px]:static">
          <Suspense fallback={<AccountNav tabs={ACCOUNT_TABS} />}>
            <AccountSidebar />
          </Suspense>
        </aside>
        <section className="flex min-w-0 flex-col gap-4">{children}</section>
      </div>
    </PageContainer>
  );
}
