/* eslint-disable @typescript-eslint/no-unused-vars */
import CreditBalanceHistory from "@/components/creditBalanceHistory/CreditBalanceHistory";
import ErrorFallback from "@/components/shared/errorBoundary/ErrorFallback";
import NextErrorBoundary from "@/components/shared/errorBoundary/NextErrorBoundary";
import UnlockHistory from "@/components/unlockHistory/UnlockHistory";
import { getUserData } from "@/services/profileService";
import { UserData } from "@/types/profile";
import React, { Suspense } from "react";
interface CreditBalanceHistoryPageProps {
  params: Promise<{ userId: string }>;
}
const page = async ({ params }: CreditBalanceHistoryPageProps) => {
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
        <UnlockHistory userData={userData} />
      </Suspense>
    </NextErrorBoundary>
  );
};

export default page;
