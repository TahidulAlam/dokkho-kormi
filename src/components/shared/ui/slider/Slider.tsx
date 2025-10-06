// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";
// import React, { useRef, useEffect } from "react";
// import { Navigation, A11y } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";

// export interface SliderProps<T> {
//   items: T[];
//   renderItem: (item: T, index: number) => React.ReactNode;
//   breakpoints?: any;
//   loop?: boolean;
//   spaceBetween?: number;
//   navigation?: boolean;
//   className?: string;
// }

// const Slider = <T,>({
//   items,
//   renderItem,
//   breakpoints = {
//     320: { slidesPerView: 2 },
//     640: { slidesPerView: 3 },
//     1024: { slidesPerView: 5 },
//   },

//   spaceBetween = 20,
//   navigation = true,
//   className = "",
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

//   return (
//     <div className={`relative ${className}`}>
//       <Swiper
//         onSwiper={(swiper) => (swiperRef.current = swiper)}
//         modules={[Navigation, A11y]}
//         // loop={loop}
//         spaceBetween={spaceBetween}
//         breakpoints={breakpoints}
//         centerInsufficientSlides={true}
//         // centeredSlides={true}
//       >
//         {items.map((item, index) => (
//           <SwiperSlide key={index}>{renderItem(item, index)}</SwiperSlide>
//         ))}
//       </Swiper>

//       {navigation && (
//         <>
//           {/* Prev Button */}
//           <button
//             ref={prevRef}
//             aria-label="Previous"
//             className="absolute lg:-left-10 top-1/2 -translate-y-1/2 w-8 h-8 items-center bg-strok hover:bg-white justify-center rounded-full  z-20 hidden 2xl:flex"
//           >
//             <svg
//               className="w-3 h-3 text-green-700 "
//               viewBox="0 0 24 24"
//               fill="none"
//             >
//               <path
//                 d="M15 6L9 12L15 18"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </button>

//           {/* Next Button */}
//           <button
//             ref={nextRef}
//             aria-label="Next"
//             className="absolute lg:-right-10 top-1/2 -translate-y-1/2 w-8 h-8 items-center justify-center rounded-full bg-strok hover:bg-white z-20 hidden 2xl:flex"
//           >
//             <svg
//               className="w-3 h-3 text-green-700"
//               viewBox="0 0 24 24"
//               fill="none"
//             >
//               <path
//                 d="M9 6L15 12L9 18"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default Slider;
"use client";
import React, { useRef } from "react";
import { Navigation, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import SwiperCore from "swiper"; // ✅ use this for types
import "swiper/css";
import "swiper/css/navigation";

export interface SliderProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  breakpoints?: SwiperCore["params"]["breakpoints"];
  loop?: boolean;
  spaceBetween?: number;
  navigation?: boolean;
  navPosition?:
    | "top-center"
    | "bottom-center"
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "sides"
    | "block";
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
  loop = false,
  spaceBetween = 20,
  navigation = true,
  navPosition = "sides",
  className = "",
}: SliderProps<T>) => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  // 🔹 Navigation position styles
  const navWrapperClasses: Record<string, string> = {
    "top-center": "absolute top-2 left-1/2 -translate-x-1/2 flex gap-2",
    "bottom-center": "absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2",
    "top-left": "absolute top-2 left-2 flex gap-2",
    "top-right": "absolute top-2 right-2 flex gap-2",
    "bottom-left": "absolute -bottom-12 left-4 flex gap-2",
    "bottom-right": "absolute -bottom-12 right-4 flex gap-2",
    sides: "absolute inset-y-0 w-full flex justify-between items-center px-2",
    block: "relative flex gap-2 mt-4 justify-center items-center",
  };

  return (
    <div className={`relative ${className}`}>
      <Swiper
        modules={[Navigation, A11y]}
        spaceBetween={spaceBetween}
        breakpoints={breakpoints}
        loop={loop}
        centerInsufficientSlides={true}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper: SwiperType) => {
          if (
            swiper.params.navigation &&
            typeof swiper.params.navigation !== "boolean"
          ) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }
        }}
        onSwiper={(swiper: SwiperType) => {
          setTimeout(() => {
            if (prevRef.current && nextRef.current && swiper.navigation) {
              swiper.params.navigation = {
                ...(typeof swiper.params.navigation === "object"
                  ? swiper.params.navigation
                  : {}),
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              };

              swiper.navigation.destroy();
              swiper.navigation.init();
              swiper.navigation.update();
            }
          });
        }}
      >
        {items.map((item, index) => (
          <SwiperSlide key={index}>{renderItem(item, index)}</SwiperSlide>
        ))}
      </Swiper>

      {navigation && (
        <div
          className={`${navWrapperClasses[navPosition]} pointer-events-none`}
        >
          {/* Prev Button */}
          <button
            ref={prevRef}
            aria-label="Previous"
            className="pointer-events-auto w-8 h-8 flex items-center justify-center rounded-full bg-strok hover:bg-white shadow z-20"
          >
            <svg
              className="w-3 h-3 text-green-700"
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
            className="pointer-events-auto w-8 h-8 flex items-center justify-center rounded-full bg-strok hover:bg-white shadow z-20"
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
      )}
    </div>
  );
};

export default Slider;

// "use client";
// import React, { useRef } from "react";
// import { Navigation, A11y } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
// import type { Swiper as SwiperType } from "swiper";
// import "swiper/css";
// import "swiper/css/navigation";

// export interface SliderProps<T> {
//   items: T[];
//   renderItem: (item: T, index: number) => React.ReactNode;
//   breakpoints?: any;
//   loop?: boolean;
//   spaceBetween?: number;
//   navigation?: boolean;
//   navPosition?:
//     | "top-center"
//     | "bottom-center"
//     | "top-left"
//     | "top-right"
//     | "bottom-left"
//     | "bottom-right"
//     | "sides"
//     | "block";
//   className?: string;
// }

// const Slider = <T,>({
//   items,
//   renderItem,
//   breakpoints = {
//     320: { slidesPerView: 2 },
//     640: { slidesPerView: 3 },
//     1024: { slidesPerView: 5 },
//   },
//   spaceBetween = 20,
//   navigation = true,
//   navPosition = "sides",
//   className = "",
// }: SliderProps<T>) => {
//   const prevRef = useRef<HTMLButtonElement | null>(null);
//   const nextRef = useRef<HTMLButtonElement | null>(null);

//   // 🔹 Navigation position styles
//   const navWrapperClasses: Record<string, string> = {
//     "top-center": "absolute top-2 left-1/2 -translate-x-1/2 flex gap-2",
//     "bottom-center": "absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2",
//     "top-left": "absolute top-2 left-2 flex gap-2",
//     "top-right": "absolute top-2 right-2 flex gap-2",
//     "bottom-left": "absolute -bottom-10 left-4 flex gap-2",
//     "bottom-right": "absolute -bottom-10 right-4 flex gap-2",
//     sides: "absolute inset-y-0 w-full flex justify-between items-center px-2",
//     block: "relative flex flex-col gap-2 mt-4 justify-center items-center",
//   };

//   return (
//     <div className={`relative ${className}`}>
//       <Swiper
//         modules={[Navigation, A11y]}
//         spaceBetween={spaceBetween}
//         breakpoints={breakpoints}
//         centerInsufficientSlides={true}
//         navigation={{
//           prevEl: prevRef.current,
//           nextEl: nextRef.current,
//         }}
//         onBeforeInit={(swiper: SwiperType) => {
//           // ✅ Type-safe narrowing
//           if (
//             swiper.params.navigation &&
//             typeof swiper.params.navigation !== "boolean"
//           ) {
//             swiper.params.navigation.prevEl = prevRef.current;
//             swiper.params.navigation.nextEl = nextRef.current;
//           }
//         }}
//       >
//         {items.map((item, index) => (
//           <SwiperSlide key={index}>{renderItem(item, index)}</SwiperSlide>
//         ))}
//       </Swiper>

//       {navigation && (
//         <div className={navWrapperClasses[navPosition]}>
//           {/* Prev Button */}
//           <button
//             ref={prevRef}
//             aria-label="Previous"
//             className="w-8 h-8 flex items-center justify-center rounded-full bg-strok hover:bg-white shadow z-20"
//           >
//             <svg
//               className="w-3 h-3 text-green-700"
//               viewBox="0 0 24 24"
//               fill="none"
//             >
//               <path
//                 d="M15 6L9 12L15 18"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </button>

//           {/* Next Button */}
//           <button
//             ref={nextRef}
//             aria-label="Next"
//             className="w-8 h-8 flex items-center justify-center rounded-full bg-strok hover:bg-white shadow z-20"
//           >
//             <svg
//               className="w-3 h-3 text-green-700"
//               viewBox="0 0 24 24"
//               fill="none"
//             >
//               <path
//                 d="M9 6L15 12L9 18"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Slider;
