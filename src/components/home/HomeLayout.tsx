/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React from "react";
import Navbar from "../shared/homeLayout/navbar/Navbar";
import { UserType } from "@/types/user";
import Footer from "../shared/footer/Footer";
// import HomePage from "./homePage/HomePage";

interface HomeLayoutProps {
  userType?: UserType;
  children: React.ReactNode;
}
const HomeLayout: React.FC<HomeLayoutProps> = ({ userType, children }) => {
  return (
    <div>
      <div className="bg-primary">
        <Navbar userType="guest" />
      </div>
      {/* <HomePage /> */}
      <div>{children}</div>
      <Footer />
    </div>
  );
};

export default HomeLayout;
