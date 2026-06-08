"use client";

import { ProfileView } from "@frontend/components/profile/ProfileView";

export default function ProfilePage() {
  return (
    <main className="mx-auto min-h-screen max-w-container-max px-margin-mobile pb-section-gap pt-32 md:px-margin-desktop">
      <ProfileView />
    </main>
  );
}
