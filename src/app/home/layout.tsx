import HomeLayout from "@/components/home/HomeLayout";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return <HomeLayout>{children}</HomeLayout>;
};

export default layout;
