"use client";

import Container from "@/components/shared/container/Container";
import React from "react";
// import WorkerCard, { Worker } from "./WorkerCard";
import Slider from "@/components/shared/ui/slider/Slider";
import ProfileCard from "./ProfileCard";
import { UserProfile } from "@/types/profile";
import Title from "@/components/shared/ui/title/Title";

const users: UserProfile[] = [
  {
    id: "user1",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 4.8,
    experience: 2,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
  {
    id: "user2",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 4.8,
    experience: 2,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
  {
    id: "user3",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 4.8,
    experience: 2,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
  {
    id: "user4",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 4.8,
    experience: 2,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
  {
    id: "user5",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 4.8,
    experience: 2,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
  {
    id: "user6",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 4.8,
    experience: 2,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
];

const TopRatedWorker: React.FC = () => {
  return (
    <div className="relative pb-11 lg:pb-0">
      <div className="absolute lg:top-6 top-2 lg:left-6 left-2 lg:right-6 right-2 lg:h-[616px] h-[313px] bg-gradient-to-b from-[#F4F6F0] to-white z-10 rounded-xl">
        <Container>
          <Title className=" lg:mt-20 mt-11 mb-6 lg:mb-4">
            {" "}
            সর্বোচ্চ রেটেড কর্মী
          </Title>

          {/* Carousel with WorkerCard */}
          <Slider
            items={users}
            breakpoints={{
              320: { slidesPerView: 2, spaceBetween: 0 },
              640: { slidesPerView: 2, spaceBetween: 0 },
              1024: { slidesPerView: 3, spaceBetween: 15 },
              1280: { slidesPerView: 4, spaceBetween: 20 },
            }}
            // spaceBetween={20}
            navigation={false}
            className="gap-2 lg:gap-4"
            renderItem={(users) => <ProfileCard user={users} />}
          />
        </Container>
      </div>

      <div className="bg-primary lg:h-[360px] h-[124px] rounded-b-2xl relative z-0"></div>
    </div>
  );
};

export default TopRatedWorker;
