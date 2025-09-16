"use client";
import React from "react";
import Container from "../../container/Container";
import PrimaryBtn from "../../button/PrimaryBtn";
import Image from "next/image";
import Link from "next/link";
import { UserType } from "@/types/user";

interface NavbarProps {
  userType?: UserType;
}

const Navbar: React.FC<NavbarProps> = ({ userType }) => {
  const navLinks = [
    { href: "/home", label: "হোম", bold: true },
    { href: "/home/category", label: "কর্মী বিভাগ", bold: false },
    { href: "/home/blog", label: "ব্লগ", bold: true },
  ];

  return (
    <header className="bg-primary">
      <Container className="flex items-center justify-between py-5 lg:h-20 h-14">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/home">
            <Image
              src="/logo.png"
              width={104}
              height={42}
              alt="Logo"
              className="hidden lg:block"
            />
            <Image
              src="/logo.png"
              width={57}
              height={24}
              alt="Logo"
              className="lg:hidden block"
            />
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="hidden lg:flex flex-1 justify-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-solaimanilipi ${
                link.bold ? "font-bold" : "font-normal"
              } text-white`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right-side buttons / icons */}
        <div className="flex items-center gap-3">
          {["worker", "client"].includes(userType ?? "") && (
            <div className="relative w-10 h-10 flex items-center justify-center bg-white rounded-full">
              <svg
                width="18"
                height="19"
                viewBox="0 0 18 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 17.334C9.9205 17.334 10.6667 16.5878 10.6667 15.6673H7.33333C7.33333 16.5878 8.0795 17.334 9 17.334ZM15.25 13.584V9.00065C15.25 6.00911 13.1096 3.50003 10.25 2.5915V2.33398C10.25 1.64363 9.69033 1.08398 9 1.08398C8.30967 1.08398 7.75 1.64363 7.75 2.33398V2.5915C4.89043 3.50003 2.75 6.00911 2.75 9.00065V13.584L1.5 14.834H16.5L15.25 13.584Z"
                  stroke="#007B08"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="absolute top-1 left-1 h-2 w-2 bg-red-600 rounded-full"></span>
            </div>
          )}

          {userType === "guest" && (
            <div className="hidden lg:flex gap-3">
              <PrimaryBtn
                size="md"
                className="bg-primary hover:bg-white hover:text-primary border-white"
              >
                লগইন
              </PrimaryBtn>
              <PrimaryBtn
                size="md"
                className="bg-white text-primary font-solaimanilipiBold"
              >
                রেজিস্ট্রেশন
              </PrimaryBtn>
            </div>
          )}
        </div>
      </Container>
    </header>
  );
};

export default Navbar;
