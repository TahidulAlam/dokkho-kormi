/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useRef, useEffect, useState } from "react";
import { Navigation, A11y, Controller, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface Reviewer {
  id: number;
  name: string;
  rating: number;
  review: string;
  image: string;
}

const reviews: Reviewer[] = [
  {
    id: 1,
    name: "শাহিদ খান",
    rating: 5,
    review:
      "দক্ষকর্মী থেকে সেবা নিয়ে আমি ভীষণ সন্তুষ্ট। খুব দ্রুত সময়ের মধ্যে দক্ষ কর্মী পেয়েছি এবং কাজও নিখুঁতভাবে সম্পন্ন হয়েছে। নিরাপদ, নির্ভরযোগ্য এবং মানসম্মত সেবা পাওয়ায় আমি ভবিষ্যতেও তাদের ব্যবহার করব।",
    image: "/images/reviews/Image-286.png",
  },
  {
    id: 2,
    name: "রাফি খান",
    rating: 4,
    review:
      "আমি ঘর পরিষ্কারের জন্য সার্ভিস নিয়েছিলাম। কর্মীরা সময়মতো এসে পেশাদারিত্বের সাথে কাজ করেছেন। পুরো ঘর একদম ঝকঝকে হয়ে গেছে। কাস্টমার সাপোর্টও খুবই ভালো ছিল।",
    image: "/images/reviews/Image-286.png",
  },
  {
    id: 3,
    name: "মেহজাবিন আক্তার",
    rating: 5,
    review:
      "সার্ভিসটি আমার প্রত্যাশার চেয়ে অনেক ভালো ছিল। কর্মীরা ভদ্র এবং অভিজ্ঞ। তারা প্রতিটি কাজ যত্নের সাথে করেছে। এত সুন্দর অভিজ্ঞতা আগে আর কোথাও পাইনি।",
    image: "/images/reviews/Image-286.png",
  },
  {
    id: 4,
    name: "সাজিদুল ইসলাম",
    rating: 4,
    review:
      "প্রথমে কিছুটা দ্বিধা ছিল, কিন্তু কাজ শেষে সত্যিই মুগ্ধ হয়েছি। সার্ভিস নির্ভরযোগ্য এবং মানসম্পন্ন। যদিও দামটা একটু বেশি মনে হয়েছে, তবে কাজের মান দেখে আমি খুশি।",
    image: "/images/reviews/Image-286.png",
  },
  {
    id: 5,
    name: "নাদিয়া হোসেন",
    rating: 5,
    review:
      "এখানকার সার্ভিস এক কথায় অসাধারণ। খুব অল্প সময়ে পেশাদার কর্মী পেয়েছি এবং তারা কাজ করেছেন নিখুঁতভাবে। আমার পরিবারও খুব সন্তুষ্ট। নিঃসন্দেহে আবারও নেবো।",
    image: "/images/reviews/Image-286.png",
  },
];

const ReviewSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const imageSwiperRef = useRef<any>(null);
  const textSwiperRef = useRef<any>(null);

  useEffect(() => {
    if (
      imageSwiperRef.current &&
      textSwiperRef.current &&
      prevRef.current &&
      nextRef.current
    ) {
      imageSwiperRef.current.controller.control = textSwiperRef.current;
      textSwiperRef.current.controller.control = imageSwiperRef.current;

      imageSwiperRef.current.params.navigation.prevEl = prevRef.current;
      imageSwiperRef.current.params.navigation.nextEl = nextRef.current;
      imageSwiperRef.current.navigation.init();
      imageSwiperRef.current.navigation.update();
    }
  }, []);

  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={index < rating ? "text-yellow-400" : "text-gray-300"}
      >
        ★
      </span>
    ));

  return (
    <div className="w-full flex flex-col lg:flex-row relative bg-white py-16 px-4 lg:px-0 h-[478px] items-center mt-[373px]">
      <div className="w-full lg:w-1/2 bg-primary lg:rounded-r-2xl rounded-b-2xl flex flex-col justify-center px-8 lg:px-16 py-12 lg:py-0 relative text-white h-[478px]">
        <h1 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
          আমাদের
          <br />
          গ্রাহকদের অভিজ্ঞতা
        </h1>
        <p className="text-lg leading-relaxed opacity-90">
          যারা দক্ষকর্মী ব্যবহার করেছেন, তাদের বাস্তব অভিজ্ঞতা ও
          <br />
          মতামত এখানে জানুন।
        </p>
      </div>

      <div
        className="
    absolute
    left-1/2 lg:top-1/2 top-9/12
    -translate-x-1/2 -translate-y-1/2
    w-[140px] h-[160px]  
    md:w-[220px] md:h-[260px]
    lg:w-[274px] lg:h-[312px]
    z-50
  "
      >
        <Swiper
          onSwiper={(swiper) => (imageSwiperRef.current = swiper)}
          modules={[Navigation, A11y, Controller, Pagination]}
          loop={true}
          slidesPerView={1}
          className="w-full h-full"
        >
          {reviews.map((reviewer) => (
            <SwiperSlide key={reviewer.id}>
              <Image
                src={reviewer.image}
                alt={reviewer.name}
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="w-full lg:w-1/2 relative flex flex-col items-center justify-center bg-gradient-to-b from-[#F4F6F0] to-white py-12 lg:py-0 h-[478px] mt-12 lg:mt-0">
        <div className="flex items-center justify-center gap-4">
          <button
            ref={prevRef}
            className="w-10 h-10 flex items-center justify-center"
          >
            <Image
              src={"/icons/leftAngle.svg"}
              alt={"angle"}
              width={27}
              height={16}
              className=""
            />
          </button>

          {/* Pagination bullets */}
          <div className="flex space-x-2">
            <div className="flex space-x-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === activeIndex ? "bg-primary" : "bg-gray-400"
                  }`}
                  onClick={() => {
                    imageSwiperRef.current?.slideToLoop(index);
                    textSwiperRef.current?.slideToLoop(index);
                  }}
                />
              ))}
            </div>
          </div>

          <button
            ref={nextRef}
            className="w-10 h-10 flex items-center justify-center"
          >
            <Image
              src={"/icons/rightAngle.svg"}
              alt={"angle"}
              width={27}
              height={16}
              className=""
            />
          </button>
        </div>
        <div className="w-full px-4 lg:px-16">
          <Swiper
            onSwiper={(swiper) => (textSwiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            modules={[Navigation, A11y, Controller, Pagination]}
            loop={true}
            slidesPerView={1}
            className="w-full"
          >
            {reviews.map((reviewer) => (
              <SwiperSlide key={reviewer.id}>
                <div className="max-w-md mx-auto text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start text-xl mb-3">
                    {renderStars(reviewer.rating)}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    {reviewer.name}
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {reviewer.review}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default ReviewSection;
