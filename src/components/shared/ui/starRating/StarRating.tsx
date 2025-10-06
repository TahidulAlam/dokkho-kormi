// components/StarRating.tsx

import React from "react";
import { Star } from "lucide-react";
import useEnToBnNum from "@/hooks/useEnToBnNum";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  showRating?: boolean;
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  size = "md",
  showRating = false,
}) => {
  const sizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };
  const converter = useEnToBnNum();
  return (
    <div className="flex items-center gap-1">
      {[...Array(maxRating)].map((_, i) => (
        <Star
          key={i}
          className={`${sizeClasses[size]} ${
            i < Math.floor(rating)
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }`}
        />
      ))}
      {showRating && (
        <span className="text-xs text-gray-600 ml-1">
          ({converter(rating)})
        </span>
      )}
    </div>
  );
};

export default StarRating;
