"use client";

import Container from "@/components/shared/container/Container";
import React from "react";
import WorkerCard, { Worker } from "./WorkerCard";
import Slider from "@/components/shared/slider/Slider";

const workers: Worker[] = [
  {
    id: 1,
    name: "মোঃ শরিফ",
    role: "সহকারি বাবুর্চি",
    image: "/workerImage.png",
    rating: "4.8",
    experience: "২ বছরের অভিজ্ঞতা",
    total_work: "১০ টি কাজ সম্পন্ন",
    location: "ঢাকা, বাংলাদেশ",
  },
  {
    id: 2,
    name: "মোঃ শরিফ",
    role: "সহকারি বাবুর্চি",
    image: "/workerImage.png",
    rating: "4.8",
    experience: "২ বছরের অভিজ্ঞতা",
    total_work: "১০ টি কাজ সম্পন্ন",
    location: "ঢাকা, বাংলাদেশ",
  },
  {
    id: 3,
    name: "মোঃ শরিফ",
    role: "সহকারি বাবুর্চি",
    image: "/workerImage.png",
    rating: "4.8",
    experience: "২ বছরের অভিজ্ঞতা",
    total_work: "১০ টি কাজ সম্পন্ন",
    location: "ঢাকা, বাংলাদেশ",
  },
  {
    id: 4,
    name: "মোঃ শরিফ",
    role: "সহকারি বাবুর্চি",
    image: "/workerImage.png",
    rating: "4.8",
    experience: "২ বছরের অভিজ্ঞতা",
    total_work: "১০ টি কাজ সম্পন্ন",
    location: "ঢাকা, বাংলাদেশ",
  },
  {
    id: 5,
    name: "মোঃ শরিফ",
    role: "সহকারি বাবুর্চি",
    image: "/workerImage.png",
    rating: "4.8",
    experience: "২ বছরের অভিজ্ঞতা",
    total_work: "১০ টি কাজ সম্পন্ন",
    location: "ঢাকা, বাংলাদেশ",
  },
  {
    id: 6,
    name: "মোঃ শরিফ",
    role: "সহকারি বাবুর্চি",
    image: "/workerImage.png",
    rating: "4.8",
    experience: "২ বছরের অভিজ্ঞতা",
    total_work: "১০ টি কাজ সম্পন্ন",
    location: "ঢাকা, বাংলাদেশ",
  },
];

const TopRatedWorker: React.FC = () => {
  return (
    <div className="relative ">
      <div className="absolute lg:top-6 top-2 lg:left-6 left-2 lg:right-6 right-2 lg:h-[616px] h-[313px] bg-gradient-linear z-10 rounded-xl">
        <Container>
          <div className="flex justify-center items-center">
            <h1 className="mb-6 lg:mb-5 lg:mt-24 mt-11 lg:text-[40px] text-2xl">
              সর্বোচ্চ রেটেড কর্মী
            </h1>
          </div>

          {/* Carousel with WorkerCard */}
          <Slider
            items={workers}
            breakpoints={{
              320: { slidesPerView: 2, spaceBetween: 0 },
              640: { slidesPerView: 2, spaceBetween: 0 },
              1024: { slidesPerView: 3, spaceBetween: 15 },
              1280: { slidesPerView: 4, spaceBetween: 20 },
            }}
            spaceBetween={20}
            navigation={true}
            renderItem={(worker) => <WorkerCard worker={worker} />}
          />
        </Container>
      </div>

      <div className="bg-primary lg:h-[360px] h-[124px] rounded-b-2xl relative z-0"></div>
    </div>
  );
};

export default TopRatedWorker;
