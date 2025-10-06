"use client";
import React from "react";
import RatingOverview from "./RatingOverview";
import ReviewItem from "./ReviewItem";
import { Review, UserProfile } from "@/types/profile";
import Title from "../../ui/title/Title";
import Button from "../../ui/button/Button";

interface ReviewsSectionProps {
  profile?: UserProfile;
  reviews?: Review[];
  ratingDistribution?: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  onLoadMore?: () => void;
  onLikeReview?: (reviewId: number) => void;
  onDislikeReview?: (reviewId: number) => void;
  onReplyToReview?: (reviewId: number) => void;
}

const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  profile,
  reviews,
  ratingDistribution,
  onLoadMore,
  onLikeReview,
  onDislikeReview,
  // onReplyToReview,
}) => {
  return (
    <div>
      <Title className="!text-2xl text-start lg:mb-8 mb-6">
        মন্তব্য/ রিভিও
      </Title>

      {/* Rating Overview */}
      <RatingOverview
        profile={profile}
        ratingDistribution={ratingDistribution}
      />

      {/* Individual Reviews */}
      <div className="space-y-4 border-t border-strok rounded-2xl pt-6">
        {reviews?.map((review) => (
          <ReviewItem
            key={review.id}
            review={review}
            onLike={onLikeReview}
            onDislike={onDislikeReview}
            // onReply={onReplyToReview}
          />
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center">
        <div>
          <Button onClick={onLoadMore} variant="secondary">
            See More
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReviewsSection;
