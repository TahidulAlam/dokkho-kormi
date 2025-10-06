import HomeLayout from "@/components/home/HomeLayout";
import React from "react";

const Homelayout = ({ children }: { children: React.ReactNode }) => {
  return <HomeLayout>{children}</HomeLayout>;
};

export default Homelayout;
