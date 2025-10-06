// components/RatingOverview.tsx

import React from "react";
import { Star } from "lucide-react";
import { UserProfile } from "@/types/profile";
import StarRating from "../../ui/starRating/StarRating";
import useEnToBnNum from "@/hooks/useEnToBnNum";

interface RatingOverviewProps {
  profile?: UserProfile;
  ratingDistribution?: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

const RatingOverview: React.FC<RatingOverviewProps> = ({
  profile,
  ratingDistribution,
}) => {
  const converter = useEnToBnNum();
  return (
    <div className="flex flex-col items-center sm:flex-row sm:items-start gap-4 sm:gap-8 mb-6">
      <div className="text-center sm:text-left flex-shrink-0 sm:w-auto items-center">
        <div className="text-3xl sm:text-4xl font-bold text-gray-800 mb-1">
          {converter(profile?.rating)}
        </div>
        <div className="flex items-center justify-center sm:justify-start mb-1">
          <StarRating
            rating={profile?.rating ? profile?.rating : 0}
            size="md"
          />
        </div>
        <div className="text-base text-gray-500 text-center">
          {converter(profile?.totalRatings ? profile?.totalRatings : 0)} জন
          রেটিং দিয়েছেন
        </div>
      </div>
      <div className="flex-1 max-w-full sm:max-w-lg">
        {ratingDistribution &&
          [5, 4, 3, 2, 1].map((rating) => {
            const count =
              ratingDistribution[rating as keyof typeof ratingDistribution] ??
              0;
            const percentage = profile?.totalRatings
              ? (count / profile.totalRatings) * 100
              : 0;

            return (
              <div key={rating} className="flex items-center gap-2 mb-1">
                <span className=" text-gray-600 w-2">{converter(rating)}</span>
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <div className="flex-1 bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-yellow-400 h-2.5 rounded-full"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-600 w-8">
                  {converter(count)}
                </span>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default RatingOverview;
