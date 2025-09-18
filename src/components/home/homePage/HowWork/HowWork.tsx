import PrimaryBtn from "@/components/shared/button/PrimaryBtn";
import Container from "@/components/shared/container/Container";
import Title from "@/components/shared/title/Title";
import Image from "next/image";
import React from "react";

const HowWork = () => {
  return (
    <div className="lg:min-h-[736px] min-h-[830px] lg:mt-72 mt-[198px] ml-4 mr-4 lg:ml-6 lg:mr-6 bg-gradient-linear rounded-xl">
      <div className="relative">
        <Container>
          {/* Title & Button */}
          <div className="flex flex-col items-center justify-center">
            <Title className="lg:mb-5 mb-4 mt-11 lg:mt-24">
              সেবা নেয়ার সহজ উপায়
            </Title>
            <PrimaryBtn className="border-none bg-[#F2D701] lg:h-[44px] h-[36px] w-[98px] mb-8 hidden lg:block">
              খোঁজ করুন
            </PrimaryBtn>
          </div>

          {/* Steps */}
          <div className="relative flex lg:flex-row flex-col justify-between min-h-[422px] p-5">
            {/* Step 1 */}
            <div className="lg:self-start self-center h-[180px] w-[291px]">
              <div className="flex flex-col items-center">
                <div className="bg-strok lg:h-20 lg:w-20 w-12 h-12 flex items-center justify-center lg:rounded-3xl rounded-xl lg:mb-5 mb-4">
                  <Image
                    src="/icons/image1.png"
                    alt="সেবা নির্বাচন আইকন"
                    width={36}
                    height={36}
                    className="object-cover w-9 h-9"
                  />
                </div>
                <Title className="lg:text-2xl text-xl mb-2.5">
                  ১. সেবা নির্বাচন করুন
                </Title>
                <p className="text-center text-[16px] text-[#656565]">
                  আপনি যেই সেবা খুঁজছেন তা ওয়েবসাইট বা <br /> অ্যাপ থেকে বেছে
                  নিন।
                </p>
              </div>
            </div>

            {/* Line 1 (desktop) */}
            <div className="absolute left-[165px] top-[195px] hidden lg:block">
              <Image
                src="/vector/line1.svg"
                alt="স্টেপ ১ থেকে স্টেপ ২ এর সংযোগ লাইন"
                width={433}
                height={78}
                className="object-cover"
                unoptimized
              />
            </div>

            {/* Line (mobile) */}
            <div className="lg:hidden block">
              <div className="flex justify-center items-center">
                <Image
                  src="/vector/line3.svg"
                  alt="স্টেপ সংযোগ লাইন"
                  width={2}
                  height={110}
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className="lg:self-end self-center h-[180px] w-[291px]">
              <div className="flex flex-col items-center">
                <div className="bg-strok lg:h-20 lg:w-20 w-12 h-12 flex items-center justify-center lg:rounded-3xl rounded-xl lg:mb-5 mb-4">
                  <Image
                    src="/icons/image2.png"
                    alt="সময়সূচি নির্বাচন আইকন"
                    width={36}
                    height={36}
                    className="object-cover lg:w-9 lg:h-9 w-6 h-6"
                  />
                </div>
                <Title className="lg:text-2xl text-xl mb-2.5">
                  ২. সময়সূচি নির্বাচন করুন
                </Title>
                <p className="text-center text-[16px] text-[#656565]">
                  আপনার সুবিধাজনক তারিখ ও সময় নির্বাচন করুন। <br /> সেবাদাতার
                  রেটিং দেখে বেছে নিন।
                </p>
              </div>
            </div>

            {/* Line 2 (desktop) */}
            <div className="absolute right-52 top-16 hidden lg:block">
              <Image
                src="/vector/line2.svg"
                alt="স্টেপ ২ থেকে স্টেপ ৩ এর সংযোগ লাইন"
                width={434}
                height={151}
                className="object-cover"
                unoptimized
              />
            </div>

            {/* Line (mobile) */}
            <div className="lg:hidden block">
              <div className="flex justify-center items-center">
                <Image
                  src="/vector/line3.svg"
                  alt="স্টেপ সংযোগ লাইন"
                  width={2}
                  height={107}
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>

            {/* Step 3 */}
            <div className="lg:self-start self-center h-[180px] w-[291px]">
              <div className="flex flex-col items-center">
                <div className="bg-strok lg:h-20 lg:w-20 w-12 h-12 flex items-center justify-center lg:rounded-3xl rounded-xl lg:mb-5 mb-4">
                  <Image
                    src="/icons/image3.png"
                    alt="অর্ডার দিন ও বিশ্রাম নিন আইকন"
                    width={36}
                    height={36}
                    className="object-cover lg:w-9 lg:h-9 w-6 h-6"
                  />
                </div>
                <Title className="lg:text-2xl text-xl mb-2.5">
                  ৩. অর্ডার দিন ও বিশ্রাম নিন
                </Title>
                <p className="text-center text-[16px] text-[#656565]">
                  অর্ডার নিশ্চিত করে অপেক্ষা করুন, সেবাদাতা যথাসময়ে পৌঁছে যাবে।
                </p>
              </div>
            </div>
          </div>
        </Container>

        {/* Decorative Ellipse */}
        <div className="absolute lg:-bottom-1/2 bottom-0 right-0 overflow-hidden">
          <Image
            src="/vector/Ellipse2.svg"
            alt="পেছনের অলঙ্করণ ইলিপস"
            width={400}
            height={400}
            className="overflow-hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default HowWork;
