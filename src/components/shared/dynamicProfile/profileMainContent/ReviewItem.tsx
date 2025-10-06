// components/ReviewItem.tsx

import React from "react";
import { ThumbsUp, ThumbsDown, MoreVertical } from "lucide-react";
import { Review } from "@/types/profile";
import StarRating from "../../ui/starRating/StarRating";
import useEnToBnNum from "@/hooks/useEnToBnNum";
// import { GrTooltip } from "react-icons/gr";

interface ReviewItemProps {
  review: Review;
  onLike?: (reviewId: number) => void;
  onDislike?: (reviewId: number) => void;
  onReply?: (reviewId: number) => void;
}

const ReviewItem: React.FC<ReviewItemProps> = ({
  review,
  onLike,
  onDislike,
  // onReply,
}) => {
  const converter = useEnToBnNum();
  return (
    <div className="border-b border-gray-200 pb-4 last:border-b-0">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-orange-600">
            {review?.name?.charAt(0) ?? "?"}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-sm font-medium text-gray-800">{review.name}</h4>
            <button className="text-gray-400 hover:text-gray-600 p-1">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <StarRating rating={review.rating ?? 0} size="sm" />

            <span className="text-xs text-gray-500">
              {converter(review.time)}
            </span>
          </div>
          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            {review.comment}
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => review.id !== undefined && onLike?.(review.id)}
              className="flex items-center gap-1 text-base text-gray-500 hover:text-secondary"
            >
              <ThumbsUp className="w-4 h-4 text-secondary" />
              <span>{converter(review.likes)}</span>
            </button>
            <button
              onClick={() => review.id !== undefined && onDislike?.(review.id)}
              className="flex items-center gap-1  text-gray-500 hover:text-secondary text-base"
            >
              <ThumbsDown className="w-4 h-4 text-secondary" />
              <span>{converter(review.dislikes)}</span>
            </button>
            {/* <button
              onClick={() => review.id !== undefined && onReply?.(review.id)}
              className="text-base hover:text-secondary text-gray-500 flex items-center gap-2"
            >
              <GrTooltip className="w-4 h-4 text-secondary" />
              Reply
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewItem;
