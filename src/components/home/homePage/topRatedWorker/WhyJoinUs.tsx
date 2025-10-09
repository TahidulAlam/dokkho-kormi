"use client";
import Container from "@/components/shared/container/Container";
import Button from "@/components/shared/ui/button/Button";
import Title from "@/components/shared/ui/title/Title";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const WhyJoinUs = () => {
  const router = useRouter();
  return (
    <Container className="">
      <div className="flex lg:flex-row flex-col justify-between items-center lg:h-[640px] my-auto">
        <div className="flex-1 lg:h-[448px] flex flex-col items-start justify-between">
          <div className="flex flex-col justify-between h-full p-4 lg:p-0">
            <Title className="font-bold text-gray-800 mb-5 lg:text-start mt-11">
              কেন আমাদের সাথেই থাকবেন
            </Title>
            <p className="text-md text-gray-600 mb-5 lg:text-start text-center">
              অভিজ্ঞতা, দক্ষতা ও আধুনিক কৌশলে প্রতিটি কাজ হয় পেশাদারিত্বের
              সঙ্গে—পরিষ্কার- <br />
              পরিচ্ছন্নতা থেকে শুরু করে মেরামত, স্থানান্তর, বিউটি কেয়ার ও
              স্বাস্থ্যসেবা পর্যন্ত।
            </p>
            <ul className="list-none p-0 h-full flex flex-col justify-between gap-4">
              <li className="flex items-center gap-2 mb-2.5 text-md text-gray-600">
                <div className="lg:w-12 lg:h-12 w-8 h-8 bg-strok rounded-full flex items-center justify-center">
                  <Image
                    src="/icons/timeIcon.svg"
                    alt="স্টেপ ১ থেকে স্টেপ ২ এর সংযোগ লাইন"
                    width={16}
                    height={16}
                    className="object-cover"
                    unoptimized
                  />
                </div>
                যেকোনো সময়, যেকোনো স্থানে আমরা প্রস্তুত।
              </li>
              <li className="flex items-center gap-2 mb-2.5 text-md text-gray-600">
                <div className="lg:w-12 lg:h-12 w-8 h-8 bg-strok rounded-full flex items-center justify-center">
                  <Image
                    src="/icons/workerIcon.svg"
                    alt="স্টেপ ১ থেকে স্টেপ ২ এর সংযোগ লাইন"
                    width={16}
                    height={16}
                    className="object-cover"
                    unoptimized
                  />
                </div>
                অভিজ্ঞ ও পেশাদার কর্মীরা সম্পন্ন করে।
              </li>
              <li className="flex items-center gap-2 mb-2.5 text-md text-gray-600">
                <div className="lg:w-12 lg:h-12 w-8 h-8 bg-strok rounded-full flex items-center justify-center">
                  <Image
                    src="/icons/fastRunIcon.svg"
                    alt="স্টেপ ১ থেকে স্টেপ ২ এর সংযোগ লাইন"
                    width={16}
                    height={16}
                    className="object-cover"
                    unoptimized
                  />
                </div>
                অর্ডার পাওয়ার পর দ্রুত কর্মী পাঠানো হয়।
              </li>
              <li className="flex items-center gap-2 mb-2.5 text-md text-gray-600">
                <div className="lg:w-12 lg:h-12 w-8 h-8 bg-strok rounded-full flex items-center justify-center">
                  <Image
                    src="/icons/safetyIcon.svg"
                    alt="স্টেপ ১ থেকে স্টেপ ২ এর সংযোগ লাইন"
                    width={16}
                    height={16}
                    className="object-cover"
                    unoptimized
                  />
                </div>
                আপনার নিরাপত্তা আমাদের অগ্রাধিকার।
              </li>
            </ul>
          </div>
          <div className="flex justify-center items-center lg:justify-start lg:items-start w-full my-8">
            <div>
              <Button
                onClick={() => router.push("/home/registration")}
                variant="secondary"
              >
                রেজিস্ট্রেশন
              </Button>
            </div>
          </div>
        </div>
        <div className="flex-1 relative ">
          <Image
            src="/images/image4.png"
            alt="Cleaning team"
            width={647}
            height={448}
            className="w-full h-auto rounded-lg object-cover"
            priority
            // sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 647px"
          />
        </div>
      </div>
    </Container>
  );
};

export default WhyJoinUs;
