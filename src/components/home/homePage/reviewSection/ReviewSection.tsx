/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import React, { useRef, useEffect, useState, useCallback, memo } from "react";
import { Navigation, A11y, Controller } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperClass } from "swiper";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import Decoration from "@/components/shared/ui/decoration/Decoration";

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

// Memoized star rating component
const StarRating = memo(({ rating }: { rating: number }) => (
  <div className="flex justify-center lg:justify-start text-xl lg:mb-3 mb-0">
    {[...Array(5)].map((_, i) => (
      <span
        key={i}
        className={i < rating ? "text-yellow-400" : "text-gray-300"}
        aria-hidden="true"
      >
        ★
      </span>
    ))}
  </div>
));
StarRating.displayName = "StarRating";

// Memoized pagination bullets component
const PaginationBullets = memo(
  ({
    count,
    activeIndex,
    onBulletClick,
  }: {
    count: number;
    activeIndex: number;
    onBulletClick: (index: number) => void;
  }) => (
    <div
      className="flex space-x-2"
      role="tablist"
      aria-label="Review navigation"
    >
      {[...Array(count)].map((_, index) => (
        <button
          key={index}
          className={`w-2 h-2 rounded-full transition-colors ${
            index === activeIndex ? "bg-primary" : "bg-gray-400"
          }`}
          onClick={() => onBulletClick(index)}
          aria-label={`Go to slide ${index + 1}`}
          role="tab"
          aria-selected={index === activeIndex}
        />
      ))}
    </div>
  )
);
PaginationBullets.displayName = "PaginationBullets";

const ReviewSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const imageSwiperRef = useRef<SwiperClass | null>(null);
  const textSwiperRef = useRef<SwiperClass | null>(null);

  const handleBulletClick = useCallback((index: number) => {
    imageSwiperRef.current?.slideToLoop(index);
    textSwiperRef.current?.slideToLoop(index);
  }, []);

  const handleSlideChange = useCallback((swiper: SwiperClass) => {
    setActiveIndex(swiper.realIndex);
  }, []);

  useEffect(() => {
    const imageSwiper = imageSwiperRef.current;
    const textSwiper = textSwiperRef.current;

    if (imageSwiper && textSwiper && prevRef.current && nextRef.current) {
      // Set up controller relationship
      imageSwiper.controller.control = textSwiper;
      textSwiper.controller.control = imageSwiper;

      // Configure navigation
      const nav = imageSwiper.params.navigation as any;
      if (nav) {
        nav.prevEl = prevRef.current;
        nav.nextEl = nextRef.current;
        imageSwiper.navigation.init();
        imageSwiper.navigation.update();
      }
    }
  }, []);

  return (
    <section
      className="w-full flex flex-col lg:flex-row relative bg-white px-4 lg:px-0 h-[478px] items-center mt-[498px]"
      aria-label="Customer reviews section"
    >
      {/* Left Section - Header */}
      <div className="w-full lg:w-1/2 bg-primary lg:rounded-r-2xl rounded-b-2xl flex flex-col justify-center lg:items-end items-center px-8 lg:px-16 py-2 pb-20 lg:pb-0 lg:py-0 relative text-white h-[478px]">
        <div className="flex flex-col justify-center lg:mr-52 mr-0">
          <h2 className="text-3xl lg:text-4xl font-bold lg:mb-6 mb-0 leading-tight text-center lg:text-left">
            আমাদের
            <br />
            গ্রাহকদের অভিজ্ঞতা
          </h2>
          <p className="text-lg leading-relaxed opacity-90">
            যারা দক্ষকর্মী ব্যবহার করেছেন, তাদের বাস্তব অভিজ্ঞতা ও
            <br className="lg:block hidden" />
            মতামত এখানে জানুন।
          </p>
        </div>
      </div>

      {/* Center - Image Swiper */}
      <div className="absolute left-1/2 lg:top-1/2 top-6/12 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[160px] md:w-[220px] md:h-[260px] lg:w-[274px] lg:h-[312px] z-20">
        <div className="absolute lg:-bottom-4/12 lg:-top-4/12 bottom-0 lg:-left-20 rotate-180 overflow-hidden h-[500px] w-[500px] lg:block hidden pointer-events-none">
          {/* <Image
            src="/vector/Ellipse11.png"
            alt=""
            width={600}
            height={600}
            className="overflow-hidden"
            priority={false}
          /> */}
        </div>
        <Swiper
          onSwiper={(swiper) => (imageSwiperRef.current = swiper)}
          modules={[Navigation, A11y, Controller]}
          loop
          slidesPerView={1}
          className="w-full h-full"
          // lazy
        >
          {reviews.map((reviewer) => (
            <SwiperSlide key={reviewer.id}>
              <div className="relative w-full h-full">
                <Image
                  src={reviewer.image}
                  alt={`${reviewer.name}'s profile picture`}
                  fill
                  className="object-cover rounded-lg shadow-lg"
                  sizes="(max-width: 768px) 140px, (max-width: 1024px) 220px, 274px"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Right Section - Review Content */}
      <div className="w-full lg:w-1/2 relative flex flex-col items-center justify-center bg-gradient-to-b from-[#F4F6F0] to-white py-8 lg:py-0 h-[478px] pt-28 lg:pt-0">
        <div className="w-full px-4 lg:px-16 order-1">
          <Swiper
            onSwiper={(swiper) => (textSwiperRef.current = swiper)}
            onSlideChange={handleSlideChange}
            modules={[Navigation, A11y, Controller]}
            loop
            slidesPerView={1}
            className="w-full"
          >
            {reviews.map((reviewer) => (
              <SwiperSlide key={reviewer.id}>
                <article className="max-w-md mx-auto text-center lg:text-left">
                  <StarRating rating={reviewer.rating} />
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    {reviewer.name}
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {reviewer.review}
                  </p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Navigation Controls */}
        <nav
          className="flex items-center justify-center gap-4 order-2 lg:order-none mt-2 lg:mt-0"
          aria-label="Slider navigation"
        >
          <button
            ref={prevRef}
            className="w-10 h-10 flex items-center justify-center hover:opacity-70 transition-opacity"
            aria-label="Previous review"
          >
            <Image src="/icons/leftAngle.svg" alt="" width={27} height={16} />
          </button>

          <PaginationBullets
            count={reviews.length}
            activeIndex={activeIndex}
            onBulletClick={handleBulletClick}
          />

          <button
            ref={nextRef}
            className="w-10 h-10 flex items-center justify-center hover:opacity-70 transition-opacity"
            aria-label="Next review"
          >
            <Image src="/icons/rightAngle.svg" alt="" width={27} height={16} />
          </button>
        </nav>
      </div>
      <Decoration
        src="/vector/Star8.png"
        alt="Decoration"
        preset="leftCenter"
        className="z-10 ml-14 w-36 h-36"
        height={200}
        width={200}
      />
      <Decoration
        src="/vector/Ellipse11.png"
        alt="Decoration"
        preset="center"
        className=" z-10 w-96 h-96"
        height={400}
        width={400}
      />
    </section>
  );
};

export default memo(ReviewSection);
