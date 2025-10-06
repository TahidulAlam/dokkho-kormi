/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useRef, useEffect } from "react";
import { Navigation, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Container from "@/components/shared/container/Container";

interface Worker {
  id: number;
  name: string;
  role?: string;
  image: string;
}

const workers: Worker[] = [
  {
    id: 1,
    name: "পরিচ্ছন্নতা",
    role: "Electrician",
    image: "/icons/Vector.png",
  },
  { id: 2, name: "পরিচ্ছন্নতা", role: "Plumber", image: "/icons/Vector.png" },
  { id: 3, name: "এসি সার্ভিস", role: "Carpenter", image: "/icons/Vector.png" },
  { id: 4, name: "বিউটি", role: "Painter", image: "/icons/Vector.png" },
  { id: 5, name: "হেলথ কেয়ার", role: "Mechanic", image: "/icons/Vector.png" },
  { id: 6, name: "ইলেকট্রিক", role: "Electrician", image: "/icons/Vector.png" },
  { id: 7, name: "ইলেকট্রিক", role: "Plumber", image: "/icons/Vector.png" },
  { id: 8, name: "প্লাম্বিং", role: "Carpenter", image: "/icons/Vector.png" },
  { id: 9, name: "এসি সার্ভিস", role: "Painter", image: "/icons/Vector.png" },
  { id: 10, name: "বিউটি", role: "Mechanic", image: "/icons/Vector.png" },
];

const WorkerCategory: React.FC = () => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    if (swiperRef.current && prevRef.current && nextRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <>
      <Container className="lg:h-[400px] h-[230px]">
        <div className="flex justify-center items-center">
          <h1 className="mb-6 lg:mb-5 lg:mt-24 mt-11 lg:text-[40px] text-2xl text-black">
            কর্মী বিভাগ সমূহ
          </h1>
        </div>
        <div className="relative">
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Navigation, A11y]}
            loop={true}
            spaceBetween={20}
            breakpoints={{
              320: { slidesPerView: 4 },
              480: { slidesPerView: 4 },
              640: { slidesPerView: 4 },
              1024: { slidesPerView: 6 },
              1280: { slidesPerView: 8 },
            }}
          >
            {workers.map((worker) => (
              <SwiperSlide key={worker.id}>
                <div className="flex flex-col justify-center items-center">
                  <div className="bg-strok border border-white rounded-full  lg:h-[100px] lg:w-[100px] w-[74px] h-[74px] flex items-center justify-center lg:mb-4">
                    <Image
                      src={worker.image}
                      alt={worker.name}
                      width={36}
                      height={36}
                      className="object-cover lg:w-9 lg:h-9 w-6 h-6"
                    />
                  </div>
                  <h1 className="text-black">{worker.name}</h1>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom navigation buttons */}
          <div className="hidden 2xl:block">
            <button
              ref={prevRef}
              aria-label="Previous"
              className="absolute 2xl:-left-10 lg:left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-strok  z-20 "
            >
              <svg
                className="w-3 h-3 text-green-700 "
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M15 6L9 12L15 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <div className="hidden 2xl:block">
            <button
              ref={nextRef}
              aria-label="Next"
              className="absolute 2xl:-right-10 lg:right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-strok  z-20"
            >
              <svg
                className="w-3 h-3 text-green-700"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M9 6L15 12L9 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </Container>
    </>
  );
};

export default WorkerCategory;
