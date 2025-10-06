import Image from "next/image";
import Link from "next/link";
import React, { memo } from "react";

// Define the Tip type
export interface Tip {
  id: string | number;
  title: string;
  category: string;
  image: string;
  uploadDate: string;
}

interface BlogCardProps {
  tip: Tip;
  hrefPrefix?: string;
}

const BlogCard: React.FC<BlogCardProps> = memo(
  ({ tip, hrefPrefix = "/home/blog" }) => {
    return (
      <Link
        href={`${hrefPrefix}/${tip.id}`}
        className="block rounded-xl cursor-pointer bg-white p-2"
      >
        {/* Image */}
        <div className="w-full h-60 relative">
          <Image
            src={tip.image}
            alt={tip.title}
            width={300}
            height={250}
            className="object-cover rounded-xl w-full h-full"
          />
        </div>

        {/* Info */}
        <div className="py-4">
          <div className="flex justify-between items-center text-gray-500 text-sm mb-2">
            <span>{tip.category}</span>
            <span>{tip.uploadDate}</span>
          </div>
          <h3 className="font-medium text-gray-800 leading-relaxed">
            {tip.title}
          </h3>
        </div>
      </Link>
    );
  }
);

BlogCard.displayName = "BlogCard";

export default BlogCard;
