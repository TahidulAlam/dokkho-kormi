/* eslint-disable @typescript-eslint/no-unused-vars */
// import Dashboard from "@/components/dashboard/Dashboard";
// import React from "react";

// const page = () => {
//   return <Dashboard />;
// };

// export default page;
import Dashboard from "@/components/dashboard/Dashboard";
import { getUserData } from "@/services/profileService";
import { UserData } from "@/types/profile";
import React from "react";

interface DashboardPageProps {
  params: Promise<{ userId: string }>;
}

const Page = async ({ params }: DashboardPageProps) => {
  const { userId } = await params;
  // let userData: UserData | null = null;

  // try {
  //   userData = await getUserData(userId);
  // } catch (err) {
  //   return <div className="p-6 text-red-500">{userId} User not found</div>;
  // }

  // if (!userData) {
  //   return <div className="p-6 text-red-500">No user data found</div>;
  // }

  return <Dashboard userType={"client"} userId={"user1"} />;
  // return <Dashboard userType={userData.userType} userId={userId} />;
};

export default Page;
