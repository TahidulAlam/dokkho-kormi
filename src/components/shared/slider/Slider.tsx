/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useRef, useEffect } from "react";
import { Navigation, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

export interface SliderProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  breakpoints?: any;
  loop?: boolean;
  spaceBetween?: number;
  navigation?: boolean;
  className?: string;
}

const Slider = <T,>({
  items,
  renderItem,
  breakpoints = {
    320: { slidesPerView: 2 },
    640: { slidesPerView: 3 },
    1024: { slidesPerView: 5 },
  },

  spaceBetween = 20,
  navigation = true,
  className = "",
}: SliderProps<T>) => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    if (navigation && swiperRef.current && prevRef.current && nextRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, [navigation]);

  return (
    <div className={`relative ${className}`}>
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        modules={[Navigation, A11y]}
        // loop={loop}
        spaceBetween={spaceBetween}
        breakpoints={breakpoints}
        centerInsufficientSlides={true}
        // centeredSlides={true}
      >
        {items.map((item, index) => (
          <SwiperSlide key={index}>{renderItem(item, index)}</SwiperSlide>
        ))}
      </Swiper>

      {navigation && (
        <>
          {/* Prev Button */}
          <button
            ref={prevRef}
            aria-label="Previous"
            className="absolute lg:-left-10 top-1/2 -translate-y-1/2 w-8 h-8 items-center bg-strok hover:bg-white justify-center rounded-full  z-20 hidden 2xl:flex"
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

          {/* Next Button */}
          <button
            ref={nextRef}
            aria-label="Next"
            className="absolute lg:-right-10 top-1/2 -translate-y-1/2 w-8 h-8 items-center justify-center rounded-full bg-strok hover:bg-white z-20 hidden 2xl:flex"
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
        </>
      )}
    </div>
  );
};

export default Slider;

// "use client";
// import React, { useRef, useEffect } from "react";
// import { Navigation, A11y, Autoplay, Pagination } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// export interface SliderProps<T> {
//   items: T[];
//   renderItem: (item: T, index: number) => React.ReactNode;
//   breakpoints?: Record<
//     number,
//     { slidesPerView: number; spaceBetween?: number }
//   >;
//   loop?: boolean;
//   spaceBetween?: number;
//   navigation?: boolean | { prevEl?: string; nextEl?: string };
//   pagination?: boolean | { type?: "bullets" | "fraction" | "progressbar" };
//   autoplay?:
//     | boolean
//     | {
//         delay?: number;
//         disableOnInteraction?: boolean;
//         pauseOnMouseEnter?: boolean;
//       };
//   slidesPerView?: number;
//   className?: string;
//   navigationClassName?: string;
//   renderCustomNav?: {
//     prev?: (isDisabled: boolean) => React.ReactNode;
//     next?: (isDisabled: boolean) => React.ReactNode;
//   };
// }

// const defaultBreakpoints = {
//   320: { slidesPerView: 1, spaceBetween: 0 },
//   640: { slidesPerView: 2, spaceBetween: 10 },
//   1024: { slidesPerView: 3, spaceBetween: 15 },
//   1280: { slidesPerView: 4, spaceBetween: 20 },
// };

// const Slider = <T,>({
//   items,
//   renderItem,
//   breakpoints = defaultBreakpoints,
//   loop = false,
//   spaceBetween = 0, // Default to 0 for minimal spacing
//   navigation = true,
//   pagination = false,
//   autoplay = false,
//   slidesPerView = 1,
//   className = "",
//   navigationClassName = "",
//   renderCustomNav,
// }: SliderProps<T>) => {
//   const prevRef = useRef<HTMLButtonElement | null>(null);
//   const nextRef = useRef<HTMLButtonElement | null>(null);
//   const swiperRef = useRef<any>(null);

//   useEffect(() => {
//     if (navigation && swiperRef.current && prevRef.current && nextRef.current) {
//       swiperRef.current.params.navigation.prevEl = prevRef.current;
//       swiperRef.current.params.navigation.nextEl = nextRef.current;
//       swiperRef.current.navigation.init();
//       swiperRef.current.navigation.update();
//     }
//   }, [navigation]);

//   const defaultPrevButton = (isDisabled: boolean) => (
//     <button
//       ref={prevRef}
//       aria-label="Previous slide"
//       disabled={isDisabled}
//       className={`absolute -left-8 top-1/2 -translate-y-1/2 w-10 h-10  items-center justify-center rounded-full bg-gray-100 hover:bg-white z-20 transition-colors hidden md:flex ${
//         isDisabled ? "opacity-50 cursor-not-allowed" : ""
//       } ${navigationClassName}`}
//     >
//       <svg className="w-4 h-4 text-green-700" viewBox="0 0 24 24" fill="none">
//         <path
//           d="M15 6L9 12L15 18"
//           stroke="currentColor"
//           strokeWidth="2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//       </svg>
//     </button>
//   );

//   const defaultNextButton = (isDisabled: boolean) => (
//     <button
//       ref={nextRef}
//       aria-label="Next slide"
//       disabled={isDisabled}
//       className={`absolute -right-8 top-1/2 -translate-y-1/2 w-10 h-10  items-center justify-center rounded-full bg-gray-100 hover:bg-white z-20 transition-colors hidden md:flex ${
//         isDisabled ? "opacity-50 cursor-not-allowed" : ""
//       } ${navigationClassName}`}
//     >
//       <svg className="w-4 h-4 text-green-700" viewBox="0 0 24 24" fill="none">
//         <path
//           d="M9 6L15 12L9 18"
//           stroke="currentColor"
//           strokeWidth="2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//       </svg>
//     </button>
//   );
//   return (
//     <div className={`relative ${className}`}>
//       <Swiper
//         onSwiper={(swiper) => (swiperRef.current = swiper)}
//         modules={[Navigation, A11y, Autoplay, Pagination]}
//         loop={loop}
//         spaceBetween={spaceBetween}
//         slidesPerView={slidesPerView}
//         breakpoints={breakpoints}
//         centerInsufficientSlides={true}
//         autoplay={
//           autoplay
//             ? typeof autoplay === "boolean"
//               ? { delay: 3000, disableOnInteraction: true }
//               : { ...autoplay, disableOnInteraction: true }
//             : false
//         }
//         pagination={
//           pagination
//             ? typeof pagination === "boolean"
//               ? { clickable: true }
//               : { clickable: true, ...pagination }
//             : false
//         }
//         role="region"
//         aria-label="Carousel"
//       >
//         {items.map((item, index) => (
//           <SwiperSlide
//             key={index}
//             role="group"
//             aria-label={`Slide ${index + 1}`}
//           >
//             {renderItem(item, index)}
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {navigation && (
//         <>
//           {renderCustomNav?.prev
//             ? renderCustomNav.prev(swiperRef.current?.isBeginning ?? true)
//             : defaultPrevButton(swiperRef.current?.isBeginning ?? true)}
//           {renderCustomNav?.next
//             ? renderCustomNav.next(swiperRef.current?.isEnd ?? true)
//             : defaultNextButton(swiperRef.current?.isEnd ?? true)}
//         </>
//       )}
//     </div>
//   );
// };

// export default Slider;
