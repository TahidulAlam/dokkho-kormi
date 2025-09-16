import Container from "@/components/shared/container/Container";
import React from "react";
import WorkerCard, { WorkerCardProps } from "./WorkerCard";
const workers: WorkerCardProps["worker"][] = [
  {
    id: 1,
    name: "John Doe",
    role: "Electrician",
    image: "/workerImage.png",
    rating: "4.8",
    experience: "5 years",
    total_work: "120",
    location: "New York",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Plumber",
    image: "/workerImage.png",
    rating: "4.6",
    experience: "3 years",
    total_work: "80",
    location: "Los Angeles",
  },
  {
    id: 3,
    name: "Mike Johnson",
    image: "/workerImage.png",
    role: "Carpenter",
    rating: "4.9",
    experience: "7 years",
    total_work: "150",
    location: "Chicago",
  },
];
const TopRatedWorker = () => {
  return (
    <div className="relative">
      <div className="absolute top-6 left-6 right-6 h-[616px] bg-background z-10 rounded-b-2xl">
        <Container>
          <div className="flex justify-center items-center">
            <h1 className="mb-6 lg:mb-5 lg:mt-24 mt-11 lg:text-[40px] text-2xl">
              সর্বোচ্চ রেটেড কর্মী
            </h1>
          </div>
          <div className="flex gap-6 flex-wrap justify-center mt-6">
            {workers.map((worker) => (
              <WorkerCard key={worker.id} worker={worker} />
            ))}
          </div>
        </Container>
      </div>
      <div className="bg-primary h-[360px] rounded-b-2xl relative z-0"></div>
    </div>
  );
};

export default TopRatedWorker;
