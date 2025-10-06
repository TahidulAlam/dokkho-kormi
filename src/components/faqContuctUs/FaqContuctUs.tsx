// import React from "react";
// import BoxAccordion, { AccordionItem } from "../shared/accordian/BoxAccordion";
// import Container from "../shared/container/Container";
// import Title from "../shared/title/Title";
// import ContuctsUs from "./ContuctsUs";

// const FaqContuctUs = () => {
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
//     <div className="static">
//       <div className="relative mt-14">
//         <div className="absolute lg:top-6 top-2 lg:left-6 left-2 lg:right-6 right-2  bg-gradient-to-b from-[#F4F6F0] to-white z-10 rounded-xl">
//           <Container className="mt-24">
//             <Title>প্রায়শই জিজ্ঞাসিত প্রশ্নাবলি</Title>
//             <Title size="md" className="text-gray-500 my-5">
//               যে প্রশ্নগুলি সবচেয়ে বেশি করা হয়, সেগুলির সমাধান এখানে রয়েছে।
//             </Title>
//             <BoxAccordion items={faqItems} />
//             <ContuctsUs />
//           </Container>
//         </div>
//         <div className="bg-primary lg:h-[360px] h-[124px] rounded-b-2xl relative z-0"></div>
//       </div>
//     </div>
//   );
// };

// export default FaqContuctUs;

import React from "react";
import BoxAccordion, {
  AccordionItem,
} from "../shared/ui/accordian/BoxAccordion";
import Container from "../shared/container/Container";
import Title from "../shared/ui/title/Title";
import ContactsUs from "./ContuctsUs";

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
      "কাজ সম্পন্ন হলে ক্লায়েন্ট অনুমোদন করলে পেমেন্ট স্বয়ংক্রিয়ভাবে মুক্তি পাবে, ব্যাঙ্ক ট্রান্সফার বা ডিজিটাল ওয়ালেটের মাধ্যমে।",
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

const FaqContuctUs = () => {
  return (
    <section className="relative mt-14">
      {/* Blue background */}
      <div className="bg-primary lg:h-[360px] h-[124px] rounded-b-2xl relative z-0" />

      {/* White floating card */}
      <div className="relative z-10 -mt-24 lg:-mt-[328px] mx-2 lg:mx-6 bg-gradient-to-b from-[#F4F6F0] to-white">
        <Container>
          <div className=" rounded-xl p-6 lg:p-10">
            <Title>প্রায়শই জিজ্ঞাসিত প্রশ্নাবলি</Title>
            <Title size="md" className="text-gray-500 my-5">
              যে প্রশ্নগুলি সবচেয়ে বেশি করা হয়, সেগুলির সমাধান এখানে রয়েছে।
            </Title>
            <BoxAccordion items={faqItems} />
            <ContactsUs />
          </div>
        </Container>
      </div>
    </section>

    // <section className="relative mt-14">
    //   <div className="absolute lg:top-6 top-2 lg:left-6 left-2 lg:right-6 right-2 bg-gradient-to-b from-[#F4F6F0] to-white z-10 rounded-xl">
    //     <Container className="mt-24">
    //       <Title>প্রায়শই জিজ্ঞাসিত প্রশ্নাবলি</Title>
    //       <Title size="md" className="text-gray-500 my-5">
    //         যে প্রশ্নগুলি সবচেয়ে বেশি করা হয়, সেগুলির সমাধান এখানে রয়েছে।
    //       </Title>
    //       <BoxAccordion items={faqItems} />
    //       <ContactsUs />
    //     </Container>
    //   </div>
    //   <div className="bg-primary lg:h-[360px] h-[124px] rounded-b-2xl relative z-0" />
    // </section>
  );
};

export default FaqContuctUs;
