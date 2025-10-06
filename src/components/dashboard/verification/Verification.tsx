/* eslint-disable react/no-unescaped-entities */
"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/shared/container/Container";
import Decoration from "@/components/shared/ui/decoration/Decoration";
import AccountRecoveryForm from "./AccountRecoveryForm";

export default function Verification() {
  return (
    <Container>
      <div className="flex flex-col lg:flex-row bg-white lg:my-13 my-0 lg:rounded-xl lg:shadow-sm">
        {/* Left side - Image Section */}
        <div className="order-2 lg:order-1 w-full lg:w-3/8 relative h-[100vh] lg:min-h-[740px] lg:h-auto mx-auto">
          <div className="relative w-full h-full rounded-b-xl lg:rounded-l-xl  overflow-hidden">
            <Image
              src="/images/logInImage.png"
              alt="Worker illustration"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 38vw"
              placeholder="blur"
              blurDataURL="..."
            />
          </div>
        </div>

        {/* Right side - Login Form */}
        <div className="order-1 lg:order-2 w-full lg:w-5/8 flex flex-col items-center justify-center p-6 lg:p-8 xl:p-12 relative ">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-2 mb-6 lg:hidden">
            {/* Logo Circle */}
            <div className="w-40 h-28 rounded-full flex items-center justify-center">
              <Image src={"/Logo.png"} alt="logo" width={164} height={110} />
            </div>

            {/* Text Content */}
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                "কর্ম ও কর্মী এখানেই"
              </h1>
              <p className="text-gray-600 text-sm">
                আপনার প্রয়োজনীয় প্রতিটি কাজ ও কর্মী খুঁজে নিন
              </p>
            </div>
          </div>
          <Decoration
            src="/vector/Ellipse11.png"
            alt="Flower Decoration"
            preset="topLeft"
            style="z-0 opacity-50"
          />
          <div className="w-full  z-10">
            <AccountRecoveryForm />
          </div>
          <Decoration
            src="/vector/Ellipse112.png"
            alt="Flower Decoration"
            preset="bottomRight"
            style="z-0 opacity-80"
          />
        </div>
      </div>
    </Container>
  );
}
