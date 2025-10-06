import React from "react";
import PhotoGallery from "./PhotoGallery";
import ReviewsSection from "./ReviewsSection";
import ProfileDetails from "./ProfileDetails";
import { UserData } from "@/types/profile";

interface ProfileMainContentProps {
  userData: UserData;
  onLoadMoreReviews?: () => void;
  onLikeReview?: (reviewId: number) => void;
  onDislikeReview?: (reviewId: number) => void;
  onReplyToReview?: (reviewId: number) => void;
}

const ProfileMainContent: React.FC<ProfileMainContentProps> = ({
  userData,
  onLoadMoreReviews,
  onLikeReview,
  onDislikeReview,
  // onReplyToReview,
}) => {
  const { profile, reviews, ratingDistribution, userType } = userData;

  return (
    <div className="lg:col-span-9 bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
      {/* Worker Description */}
      {userType === "worker" && profile && (
        <section className="mb-6 border-b border-gray-200 pb-6">
          <h1 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
            {profile.address?.occupation ?? "কোনো পেশা উল্লেখ নেই"}
          </h1>
          {profile.description && (
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {profile.description}
            </p>
          )}
        </section>
      )}

      {/* Address Details (for clients) */}
      {userType === "client" && profile?.address && (
        <ProfileDetails address={profile.address} />
      )}

      {/* Photo Gallery (only workers have images) */}
      {userType === "worker" && profile?.images?.length ? (
        <section className="mt-6">
          <PhotoGallery images={profile.images} />
        </section>
      ) : null}

      {/* Reviews */}
      <section className="mt-6">
        <ReviewsSection
          profile={profile}
          reviews={reviews}
          ratingDistribution={ratingDistribution}
          onLoadMore={onLoadMoreReviews}
          onLikeReview={onLikeReview}
          onDislikeReview={onDislikeReview}
          // onReplyToReview={onReplyToReview}
        />
      </section>
    </div>
  );
};

export default ProfileMainContent;
