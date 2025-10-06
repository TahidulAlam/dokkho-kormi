"use client";
import React from "react";
import MaskedImage from "../../maskedImage/MaskedImage";
import Slider from "../../ui/slider/Slider";

interface PhotoGalleryProps {
  images: string[];
  title?: string;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  images,
  title = "কাজের ছবি/ ছবির অ্যালবাম",
}) => {
  const variants = ["full", "split-horizontal", "split-4"] as const;

  if (!images.length) return null;

  return (
    <div className="mb-6 sm:mb-8 border-b border-b-strok pb-14">
      <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-4">
        {title}
      </h2>

      <div className="w-full">
        <Slider
          items={images}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 0 },
            640: { slidesPerView: 1, spaceBetween: 0 },
            1024: { slidesPerView: 3, spaceBetween: 5 },
            1280: { slidesPerView: 3, spaceBetween: 5 },
          }}
          spaceBetween={20}
          navigation={true}
          navPosition="bottom-right"
          renderItem={(users, index) => (
            <MaskedImage
              key={index}
              src={users}
              // height={200}
              // width={240}
              className="w-full h-64"
              alt={`Food ${index + 1}`}
              variant={variants[index % variants.length]}
              gap={4}
              radius={12}
            />
          )}
        />
      </div>
    </div>
  );
};

export default PhotoGallery;
