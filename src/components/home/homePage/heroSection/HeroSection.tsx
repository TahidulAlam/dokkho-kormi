/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import Button from "@/components/shared/ui/button/Button";
import PrimaryBtn from "@/components/shared/ui/button/PrimaryBtn";
import Dropdown, {
  DropdownItem,
} from "@/components/shared/ui/dropdown/Dropdown";
import Select from "@/components/shared/ui/select/Select";
import { ChevronUp } from "lucide-react";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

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
}: // ctaText = "Get Started",
// onCtaClick,
HeroSectionProps) {
  const [selectedPlace, setSelectedPlace] = useState("স্থান বাছাই করুন");
  const [selectedWorkType, setSelectedWorkType] = useState(
    "কাজের ধরণ বাছাই করুন"
  );
  const router = useRouter();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (selectedPlace) params.append("place", selectedPlace);
    if (selectedWorkType) params.append("workType", selectedWorkType);

    router.push(`/home/category?${params.toString()}`);
  };
  const placeItems: DropdownItem[] = [
    {
      id: "1",
      label: "ঢাকা",
      onClick: () => setSelectedPlace("ঢাকা"),
    },
    {
      id: "2",
      label: "চট্টগ্রাম",
      onClick: () => setSelectedPlace("চট্টগ্রাম"),
    },
    {
      id: "3",
      label: "খুলনা",
      onClick: () => setSelectedPlace("খুলনা"),
    },
  ];
  const workTypeItems: DropdownItem[] = [
    {
      id: "1",
      label: "বাবুর্চি",
      onClick: () => setSelectedWorkType("বাবুর্চি"),
    },
    {
      id: "2",
      label: "ইলেকট্রেশিয়ান",
      onClick: () => setSelectedWorkType("ইলেকট্রেশিয়ান"),
    },
    {
      id: "3",
      label: "এসি মেকানিক",
      onClick: () => setSelectedWorkType("এসি মেকানিক"),
    },
  ];

  // const dayItems: DropdownItem[] = [
  //   {
  //     id: "1",
  //     label: "ঢাকা",
  //     onClick: () => setSelectedDate("ঢাকা"),
  //   },
  //   {
  //     id: "2",
  //     label: "চট্টগ্রাম",
  //     onClick: () => setSelectedDate("চট্টগ্রাম"),
  //   },
  //   {
  //     id: "3",
  //     label: "খুলনা",
  //     onClick: () => setSelectedDate("খুলনা"),
  //   },
  // ];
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
          <div className="grid grid-cols-2 lg:gap-5 gap-3.5 lg:mb-5 mb-3 ">
            <Dropdown
              label={selectedPlace}
              labelClass="bg-white p-2 lg:w-[184px] w-[67px] flex justify-between text-gray-600 whitespace-nowrap gap-2 mb-1"
              menuItems={placeItems}
              position="bottom-center"
            />
            <Dropdown
              label={selectedWorkType}
              labelClass="bg-white p-2 lg:w-[184px] w-[67px] flex justify-between text-gray-600 whitespace-nowrap gap-2 mb-1"
              labelHeaderClass="bg-blue-500"
              menuItems={workTypeItems}
              position="bottom-center"
            />
            {/* <Dropdown
              label={selectedDate}
              labelClass="bg-white p-2 lg:w-[184px] w-[67px] flex justify-between text-gray-600 whitespace-nowrap gap-2 mb-1"
              menuItems={dayItems}
              position="bottom-center"
            /> */}
          </div>
          <div>
            <Button variant="secondary" onClick={handleSearch}>
              খোঁজ করুন
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
