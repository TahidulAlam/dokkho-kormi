/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import Button from "@/components/shared/ui/button/Button";
import PrimaryBtn from "@/components/shared/ui/button/PrimaryBtn";
import Select from "@/components/shared/ui/select/Select";

import Image from "next/image";

interface HeroSectionProps {
  imageSrc: string;
  imageAlt: string;
  title?: string;
  subtitle?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

export default function HeroSection({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  ctaText = "Get Started",
  onCtaClick,
}: HeroSectionProps) {
  return (
    <section className="relative lg:h-[800px] h-[240px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-black/0 " />

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 mx-auto">
        <div className=" flex flex-col items-center justify-center lg:w-[800px] w-[315px]  lg:h-[400px] h-[164px] bg-white/5 backdrop-blur-[4px] border border-white/20 lg:rounded-2xl rounded-lg  shadow-2xl">
          {title && (
            <h1 className="text-[28px] h-[20px] lg:h-auto md:text-5xl lg:text-[44px] font-bold text-white leading-tight lg:mb-8 mb-5">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
          <div className="flex lg:gap-5 gap-3.5 lg:mb-5 mb-3 ">
            <Select
              buttonWidth="lg:w-[184px] w-[67px] lg:h-[44px] h-[36px]"
              optionWidth="lg:w-[200px] w-[120px]"
              placeholder="স্থান বাছাই করুন"
            />
            <Select
              buttonWidth="lg:w-[184px] w-[109px] lg:h-[44px] h-[36px]"
              //   className="lg:w-[184px] w-[109px] lg:h-[44px] h-[36px] "
              optionWidth="lg:w-[200px] w-[120px]"
              placeholder="কাজের ধরণ বাছাই করুন"
            />
            <Select
              buttonWidth="lg:w-[184px] w-[67px] lg:h-[44px] h-[36px]"
              className="lg:w-[184px] w-[67px]  lg:h-[44px] h-[36px] "
              //   optionWidth="lg:w-[200px] w-[120px]"
              placeholder="দিন নির্বাচন করুন"
            />
          </div>
          <div>
            <Button variant="secondary">খোঁজ করুন</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
