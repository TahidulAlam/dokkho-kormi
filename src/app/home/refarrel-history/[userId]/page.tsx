/* eslint-disable @typescript-eslint/no-unused-vars */
import RefarrelHistory from "@/components/refarrelHistory/RefarrelHistory";
import ErrorFallback from "@/components/shared/errorBoundary/ErrorFallback";
import NextErrorBoundary from "@/components/shared/errorBoundary/NextErrorBoundary";
import { getUserData } from "@/services/profileService";
import { UserData } from "@/types/profile";
import React, { Suspense } from "react";

interface ReffarelHistoryPageProps {
  params: Promise<{ userId: string }>;
}

const page = async ({ params }: ReffarelHistoryPageProps) => {
  const { userId } = await params;
  let userData: UserData | null = null;
  try {
    userData = await getUserData(userId);
  } catch (err) {
    return <div className="p-6 text-red-500">${userId} User not found</div>;
  }

  if (!userData) {
    return <div className="p-6 text-red-500">No user data found</div>;
  }
  return (
    <NextErrorBoundary>
      <Suspense fallback={<ErrorFallback />}>
        <RefarrelHistory userData={userData} />
      </Suspense>
    </NextErrorBoundary>
  );
};

export default page;
