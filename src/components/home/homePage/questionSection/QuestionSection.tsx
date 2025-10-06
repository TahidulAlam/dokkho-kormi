// import BoxAccordion, {
//   AccordionItem,
// } from "@/components/shared/ui/accordian/BoxAccordion";
// import Container from "@/components/shared/container/Container";
// import Title from "@/components/shared/ui/title/Title";
// import React from "react";

// const QuestionSection = () => {
//   const faqItems: AccordionItem[] = [
//     {
//       title: "দক্ষকর্মীতে কিভাবে নিবন্ধন করা যাবে?",
//       description:
//         'দক্ষকর্মীর ওয়েবসাইটে গিয়ে "সাইন আপ" বাটনে ক্লিক করুন এবং প্রয়োজনীয় তথ্য পূরণ করুন। ইমেইল যাচাই করে নিবন্ধন সম্পন্ন করুন।',
//     },
//     {
//       title: "কোম্পানি কিভাবে কর্মী নিয়োগ করতে পারবে?",
//       description:
//         "কোম্পানি অ্যাকাউন্ট তৈরি করে চাকরির বিজ্ঞাপন পোস্ট করতে পারে, প্রোফাইল পর্যালোচনা করে ইন্টারভিউ নেয় এবং উপযুক্ত কর্মী নিয়োগ করতে পারে।",
//     },
//     {
//       title: "কাজ সম্পন্ন হলে পেমেন্ট প্রক্রিয়া কেমন হবে?",
//       description:
//         "কাজ সম্পন্ন হলে ক্লায়েন্ট অনুমোদন করলে পেমেন্ট স্বয়ংক্রিয়ভাবে মুক্তি পাবে, ব্যাঙ্ক ট্রান্সফার বা ডিজিটাল ওয়ালেটের মাধ্যমে।",
//     },
//     {
//       title: "আমার প্রোফাইল বা তথ্য কি নিরাপদ থাকবে?",
//       description:
//         "হ্যাঁ, আমরা উন্নত এনক্রিপশন এবং গোপনীয়তা নীতি ব্যবহার করে আপনার তথ্য সুরক্ষিত রাখি।",
//     },
//     {
//       title: "সাপোর্ট টিমে যোগাযোগ করবো কিভাবে?",
//       description:
//         "ইমেইল, লাইভ চ্যাট বা ফোনের মাধ্যমে সাপোর্ট টিমের সাথে যোগাযোগ করতে পারবেন। যোগাযোগের বিবরণ ওয়েবসাইটে পাওয়া যাবে।",
//     },
//     {
//       title: "প্রোফাইলে দক্ষতা যোগ করবো কিভাবে?",
//       description:
//         'প্রোফাইল সেটিংসে গিয়ে "দক্ষতা" সেকশনে নতুন দক্ষতা যোগ করুন এবং সেভ করুন।',
//     },
//   ];
//   return (
//     <div className="w-full flex flex-col lg:flex-row relative  lg:py-16 py-0  lg:h-[592px] items-center lg:mt-[90px] mt-[550px]">
//       <div className=" w-full lg:w-1/2  md:flex flex-col bg-gradient-to-b from-[#F4F6F0] to-white justify-center px-8 lg:px-16 py-12 lg:py-0 relative text-white lg:h-[592px] h-[478px] lg:block hidden"></div>
//       <Container className="absolute left-1/2 right-2 bottom-4 lg:top-1/2  -translate-x-1/2 lg:-translate-y-1/2  lg:p-21 p-2 rounded-xl z-40 border border-gray-50 lg:w-full w-[343px] lg:h-[400px] lg:bottom-0 mx-auto bg-white">
//         <Title>সাধারণ জিজ্ঞাসা</Title>
//         <BoxAccordion items={faqItems} />
//       </Container>
//       <div className="w-full lg:w-1/2 relative flex flex-col items-center justify-center bg-primary py-12 lg:py-0 lg:h-[592px] h-[260px] lg:rounded-l-2xl rounded-t-2xl "></div>
//     </div>
//   );
// };

// export default QuestionSection;

"use client";

import BoxAccordion, {
  AccordionItem,
} from "@/components/shared/ui/accordian/BoxAccordion";
import Container from "@/components/shared/container/Container";
import Title from "@/components/shared/ui/title/Title";
import React from "react";

const QuestionSection = () => {
  const faqItems: AccordionItem[] = [
    {
      title: "দক্ষকর্মীতে কিভাবে নিবন্ধন করা যাবে?",
      description:
        'দক্ষকর্মীর ওয়েবসাইটে গিয়ে "সাইন আপ" বাটনে ক্লিক করুন এবং প্রয়োজনীয় তথ্য পূরণ করুন। ইমেইল যাচাই করে নিবন্ধন সম্পন্ন করুন।',
    },
    {
      title: "কোম্পানি কিভাবে কর্মী নিয়োগ করতে পারবে?",
      description:
        "কোম্পানি অ্যাকাউন্ট তৈরি করে চাকরির বিজ্ঞাপন পোস্ট করতে পারে, প্রোফাইল পর্যালোচনা করে ইন্টারভিউ নেয় এবং উপযুক্ত কর্মী নিয়োগ করতে পারে।",
    },
    {
      title: "কাজ সম্পন্ন হলে পেমেন্ট প্রক্রিয়া কেমন হবে?",
      description:
        "কাজ সম্পন্ন হলে ক্লায়েন্ট অনুমোদন করলে পেমেন্ট স্বয়ংক্রিয়ভাবে মুক্তি পাবে, ব্যাঙ্ক ট্রان্সফার বা ডিজিটাল ওয়ালেটের মাধ্যমে।",
    },
    {
      title: "আমার প্রোফাইল বা তথ্য কি নিরাপদ থাকবে?",
      description:
        "হ্যাঁ, আমরা উন্নত এনক্রিপশন এবং গোপনীয়তা নীতি ব্যবহার করে আপনার তথ্য সুরক্ষিত রাখি।",
    },
    {
      title: "সাপোর্ট টিমে যোগাযোগ করবো কিভাবে?",
      description:
        "ইমেইল, লাইভ চ্যাট বা ফোনের মাধ্যমে সাপোর্ট টিমের সাথে যোগাযোগ করতে পারবেন। যোগাযোগের বিবরণ ওয়েবসাইটে পাওয়া যাবে।",
    },
    {
      title: "প্রোফাইলে দক্ষতা যোগ করবো কিভাবে?",
      description:
        'প্রোফাইল সেটিংসে গিয়ে "দক্ষতা" সেকশনে নতুন দক্ষতা যোগ করুন এবং সেভ করুন।',
    },
  ];

  return (
    <section className="relative w-full min-h-[600px] lg:min-h-[592px] flex items-center justify-center py-4 lg:py-24 mt-20 lg:mt-24">
      {/* Background Container */}
      <div className="absolute inset-0 w-full h-full flex flex-col lg:flex-row pointer-events-none">
        {/* Left Background */}
        <div
          className="hidden lg:block lg:w-1/2 h-full bg-gradient-to-b from-[#F4F6F0] to-white"
          aria-hidden="true"
        />

        {/* Right Background */}
        <div
          className="w-full lg:w-1/2 h-[45%] lg:h-full bg-primary mt-auto rounded-l-2xl"
          aria-hidden="true"
        />
      </div>

      {/* Centered Content using Container component */}
      <Container
        mainClassName="relative z-10 h-full flex items-center justify-center mx-4"
        className="w-full"
      >
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm lg:shadow-md p-6 lg:p-8 w-full">
          <Title className="text-center mb-6 lg:mb-8">সাধারণ জিজ্ঞাসা</Title>
          <BoxAccordion items={faqItems} />
        </div>
      </Container>
    </section>
  );
};

export default React.memo(QuestionSection);

// "use client";

// import BoxAccordion, {
//   AccordionItem,
// } from "@/components/shared/ui/accordian/BoxAccordion";
// import Container from "@/components/shared/container/Container";
// import Title from "@/components/shared/ui/title/Title";
// import React from "react";

// const QuestionSection = () => {
//   const faqItems: AccordionItem[] = [
//     {
//       title: "দক্ষকর্মীতে কিভাবে নিবন্ধন করা যাবে?",
//       description:
//         'দক্ষকর্মীর ওয়েবসাইটে গিয়ে "সাইন আপ" বাটনে ক্লিক করুন এবং প্রয়োজনীয় তথ্য পূরণ করুন। ইমেইল যাচাই করে নিবন্ধন সম্পন্ন করুন।',
//     },
//     {
//       title: "কোম্পানি কিভাবে কর্মী নিয়োগ করতে পারবে?",
//       description:
//         "কোম্পানি অ্যাকাউন্ট তৈরি করে চাকরির বিজ্ঞাপন পোস্ট করতে পারে, প্রোফাইল পর্যালোচনা করে ইন্টারভিউ নেয় এবং উপযুক্ত কর্মী নিয়োগ করতে পারে।",
//     },
//     {
//       title: "কাজ সম্পন্ন হলে পেমেন্ট প্রক্রিয়া কেমন হবে?",
//       description:
//         "কাজ সম্পন্ন হলে ক্লায়েন্ট অনুমোদন করলে পেমেন্ট স্বয়ংক্রিয়ভাবে মুক্তি পাবে, ব্যাঙ্ক ট্রান্সফার বা ডিজিটাল ওয়ালেটের মাধ্যমে।",
//     },
//     {
//       title: "আমার প্রোফাইল বা তথ্য কি নিরাপদ থাকবে?",
//       description:
//         "হ্যাঁ, আমরা উন্নত এনক্রিপশন এবং গোপনীয়তা নীতি ব্যবহার করে আপনার তথ্য সুরক্ষিত রাখি।",
//     },
//     {
//       title: "সাপোর্ট টিমে যোগাযোগ করবো কিভাবে?",
//       description:
//         "ইমেইল, লাইভ চ্যাট বা ফোনের মাধ্যমে সাপোর্ট টিমের সাথে যোগাযোগ করতে পারবেন। যোগাযোগের বিবরণ ওয়েবসাইটে পাওয়া যাবে।",
//     },
//     {
//       title: "প্রোফাইলে দক্ষতা যোগ করবো কিভাবে?",
//       description:
//         'প্রোফাইল সেটিংসে গিয়ে "দক্ষতা" সেকশনে নতুন দক্ষতা যোগ করুন এবং সেভ করুন।',
//     },
//   ];

//   return (
//     <section className="relative w-full min-h-[600px] lg:min-h-[592px] mt-44 lg:mt-32 flex items-center justify-center py-8 lg:py-0">
//       {/* Background Container */}
//       <div className="absolute inset-0 w-full h-full flex flex-col lg:flex-row">
//         {/* Left Background (Gradient) - Hidden on mobile, visible on desktop */}
//         <div className="hidden lg:block lg:w-1/2 h-full bg-gradient-to-b from-[#F4F6F0] to-white rounded-l-2xl"></div>

//         {/* Right Background (Primary Color) - Full width on mobile, half on desktop */}
//         <div className="w-full lg:w-1/2 h-[260px] lg:h-full bg-primary rounded-t-2xl lg:rounded-t-none lg:rounded-r-2xl mt-auto lg:mt-0"></div>
//       </div>

//       {/* Content Container */}
//       <Container className="relative z-10 w-full max-w-[343px]  mx-auto mt-2">
//         <div className="bg-white rounded-xl border border-gray-50 lg:px-6 lg:py-8 py- ">
//           <Title>সাধারণ জিজ্ঞাসা</Title>
//           <BoxAccordion items={faqItems} />
//         </div>
//       </Container>
//     </section>
//   );
// };

// export default QuestionSection;
