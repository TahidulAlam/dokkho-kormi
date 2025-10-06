import Container from "@/components/shared/container/Container";
import Title from "@/components/shared/ui/title/Title"; // Note: This import is unused in the code; consider removing if not needed elsewhere.
import Image from "next/image";
import React from "react";
import WhyJoinUs from "../topRatedWorker/WhyJoinUs";

const SuggestionTips = () => {
  const tips = [
    {
      id: 1,
      image: "/images/image1.png",
      category: "পরিষ্কার পরিচ্ছন্নতা",
      time: "৫ মিনিটের",
      title: "ঘর পরিষ্কার রাখতে কিছু জীবাণুমুক্ত রাখার সহজ কার্যকর উপায়",
    },
    {
      id: 2,
      image: "/images/image2.png",
      category: "পরিষ্কার পরিচ্ছন্নতা",
      time: "৫ মিনিটের",
      title: "বাথরুম টাইলস পরিষ্কার করার উপায় টাইলের যত্ন কার করার নিয়মসমূহ",
    },
    {
      id: 3,
      image: "/images/image3.png",
      category: "পরিষ্কার পরিচ্ছন্নতা",
      time: "৫ মিনিটের",
      title: "প্রাকৃতিক উপাদান দিয়ে সোফার ও আসবাবের ভেতর ঘরের টিপস",
    },
  ];

  return (
    <div className="bg-primary relative lg:h-[912px] h-[1624px] rounded-b-2xl ">
      <Container className="relative lg:mb-24 mb-10 pt-20">
        {/* Header */}
        <div className="text-center mb-12">
          <Title className="text-white mb-4">পরামর্শ ও টিপস</Title>
          <p className="text-white text-lg opacity-90">
            জীবনযাত্রার মান বৃদ্ধি করতে এবং সুন্দর জীবনের জন্য কার্যকরী পরামর্শ
            পড়ুন
          </p>
        </div>

        {/* Tips Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mx-auto">
          {tips.map((tip) => (
            <div
              key={tip.id}
              className="bg-white rounded-2xl overflow-hidden px-4 py-5 lg:h-[403px] lg:w-[413px] h-[350px] w-[343px] mx-auto"
            >
              {/* Image */}
              <div className="flex justify-center items-center">
                <div className="relative lg:h-[260px] lg:w-[373px] h-[220px] w-[311px] rounded-xl">
                  <Image
                    src={tip.image}
                    alt={tip.title}
                    fill
                    className="object-cover rounded-xl"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="pt-4">
                {/* Category and Time */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-600 text-sm font-medium">
                    {tip.category}
                  </span>
                  <span className="text-gray-500 text-sm">{tip.time}</span>
                </div>

                {/* Title */}
                <h3 className="text-gray-800 font-semibold text-lg leading-6 mb-4">
                  {tip.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
      </Container>
      <div className="bg-gradient-to-b from-[#F4F6F0] to-white absolute lg:left-6 left-2 lg:right-6 right-2 rounded-b-2xl z-0 rounded-xl my-auto mx-2 ">
        <WhyJoinUs />
      </div>
    </div>
  );
};

export default SuggestionTips;
