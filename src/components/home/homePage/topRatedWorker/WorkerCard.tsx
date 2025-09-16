import Image from "next/image";
import React from "react";
import { GoArrowUpRight } from "react-icons/go";

export interface WorkerCardProps {
  worker: {
    id: number;
    name: string;
    role?: string;
    image?: string;
    rating?: string; // rating as string, e.g., "4.2"
    experience?: string;
    total_work?: string;
    location?: string;
  };
}

const WorkerCard: React.FC<WorkerCardProps> = ({ worker }) => {
  // Convert rating to number
  const rating = worker.rating ? parseFloat(worker.rating) : 0;

  // Create an array of 5 items for stars
  const stars = Array.from({ length: 5 }, (_, index) => {
    if (rating >= index + 1) {
      return "full"; // full star
    } else if (rating > index && rating < index + 1) {
      return "half"; // half star (optional)
    } else {
      return "empty"; // empty star
    }
  });

  return (
    <div className="bg-white rounded-xl p-4 border border-secondary bg w-[305px] h-[364px] flex flex-col items-center justify-between text-center">
      {/* Worker Image */}
      <div className="flex gap-3">
        {worker?.image ? (
          <Image
            src={worker.image}
            alt={worker.name}
            width={140}
            height={140}
            className="object-cover mb-3"
          />
        ) : (
          <div className="w-24 h-24 bg-gray-300 mb-3 flex items-center justify-center rounded-full">
            No Image
          </div>
        )}
        <div className="flex flex-col items-start">
          <h3 className="text-lg font-semibold">{worker.name}</h3>
          {worker.role && (
            <p className="text-sm text-gray-500">{worker.role}</p>
          )}
          <div className="flex mt-2">
            {stars.map((star, index) => (
              <span key={index} className="text-yellow-500">
                {star === "full" ? "★" : "☆"}
              </span>
            ))}
            {worker.rating && (
              <span className="text-gray-500 ml-2 text-sm">
                ({worker.rating})
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Rating */}

      {/* Experience & Total Work */}
      <div className="flex flex-col items-start w-full">
        {worker.experience && (
          <div className="flex items-center gap-2">
            <div>
              <Image
                src="/icons/duration.svg"
                alt="duration"
                width={12}
                height={12}
              />
            </div>
            <p className=" text-gray-400 text-sm">
              Experience: {worker.experience}
            </p>
          </div>
        )}

        {worker.total_work && (
          <p className="mt-2 text-gray-400 text-sm">
            Total Work: {worker.total_work}
          </p>
        )}

        {worker.location && (
          <p className="mt-2 text-gray-400 text-sm">{worker.location}</p>
        )}
      </div>
      <div>
        <button
          type="button"
          className="flex justify-between h-[52px] w-[273px] bg-strok border border-secondary items-center rounded-full"
        >
          <div className="w-3/4">
            <h1>প্রোফাইল দেখুন</h1>
          </div>
          <div className="w-1/4 flex justify-end">
            <div className="bg-primary  h-[44px] w-[44px] mr-1  rounded-full flex items-center justify-center">
              <GoArrowUpRight className="text-xl text-white" />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default WorkerCard;
