import { Suspense } from "react";
import { privateMetadata } from "@/lib/seo";
import { AccountEmpty } from "@/components/store/account/account-empty";
import { AccountHeading } from "@/components/store/account/account-heading";
import { ProfileForm } from "@/components/store/account/profile-form";
import { getAccountProfile } from "@/services/store-account.service";

export const metadata = privateMetadata("Profile");

async function AccountProfile() {
  const profile = await getAccountProfile();

  if (!profile) {
    return (
      <AccountEmpty
        icon="user"
        title="We couldn’t load your profile"
        description="Please refresh the page or sign in again."
      />
    );
  }

  return <ProfileForm profile={profile} />;
}

export default function AccountProfilePage() {
  return (
    <>
      <AccountHeading title="Profile" />
      <Suspense>
        <AccountProfile />
      </Suspense>
    </>
  );
}
