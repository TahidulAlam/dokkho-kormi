import React from "react";
import Image from "next/image";

export interface Reviewer {
  id: number;
  name: string;
  rating: number;
  review: string;
  image: string;
}

export interface ReviewerCardProps {
  reviewer: Reviewer;
}

const ReviewCard: React.FC<ReviewerCardProps> = ({ reviewer }) => {
  const { name, rating, review, image } = reviewer;

  // Generate stars
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < rating ? "text-yellow-500" : "text-gray-300"}>
      ★
    </span>
  ));

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col gap-4 max-w-md w-full">
      {/* Reviewer Info */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full overflow-hidden border border-gray-200">
          <Image
            src={image}
            alt={name}
            width={56}
            height={56}
            className="object-cover w-full h-full"
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
          <div className="flex">{stars}</div>
        </div>
      </div>

      {/* Review Text */}
      <p className="text-gray-600 text-sm leading-relaxed">{review}</p>
    </div>
  );
};

export default ReviewCard;
