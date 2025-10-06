/* eslint-disable @typescript-eslint/no-unused-vars */

import React, { Suspense } from "react";
import { UserData } from "@/types/profile";
import ProfileBlock from "@/components/shared/dynamicProfile/profileblock/ProfileBlock";
import PromotionalBanners from "@/components/shared/dynamicProfile/profileMainContent/PromotionalBanners";
import ProfileMainContent from "@/components/shared/dynamicProfile/profileMainContent/ProfileMainContent";
import { getUserData } from "@/services/profileService";
import Container from "@/components/shared/container/Container";
import NextErrorBoundary from "@/components/shared/errorBoundary/NextErrorBoundary";
import ErrorFallback from "@/components/shared/errorBoundary/ErrorFallback";
import PromotionalBanner from "@/components/shared/dynamicProfile/profileblock/PromotionalBanner";

interface ProfilePageProps {
  params: Promise<{ userId: string }>;
}

const ProfilePage = async ({ params }: ProfilePageProps) => {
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
        <div className="lg:block hidden">
          <PromotionalBanner />
        </div>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:mt-14 mt-11">
          <div className="lg:col-span-4 space-y-10 lg:space-y-6">
            <ProfileBlock
              profile={userData?.profile}
              userType={userData.userType}
            />
            <PromotionalBanners />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8">
            <ProfileMainContent userData={userData} />
          </div>
        </Container>
      </Suspense>
    </NextErrorBoundary>
  );
};

export default ProfilePage;
