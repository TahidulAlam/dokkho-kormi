"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";
import React from "react";
import Container from "../shared/container/Container";
import Title from "../shared/ui/title/Title";
import BlogCard from "./BlogCard";

interface Tip {
  id: number;
  category: string;
  title: string;
  image: string;
  uploadDate: string;
}

const tips: Tip[] = [
  {
    id: 1,
    category: "পরিষ্কার পোশাক",
    title: "ঘর সবসময় ঝকঝকে ও জীবাণুমুক্ত রাখার সহজ কার্যকর উপায়",
    image: "/images/blogImage/image2.png",
    uploadDate: "01/10/2025",
  },
  {
    id: 2,
    category: "পরিষ্কার",
    title: "বাড়িতে ইলেকট্রনিক্স যন্ত্রপাতি দীর্ঘস্থায়ী রাখার কার্যকর কৌশলসমূহ",
    image: "/images/blogImage/image3.png",
    uploadDate: "01/10/2025",
  },
  {
    id: 3,
    category: "পরিষ্কার",
    title: "প্রাকৃতিকভাবে ত্বকের সৌন্দর্য ধরে রাখার ৭টি কার্যকর টিপস",
    image: "/images/blogImage/image4.png",
    uploadDate: "01/10/2025",
  },
  {
    id: 4,
    category: "পরিষ্কার পোশাক",
    title: "ঘর সবসময় ঝকঝকে ও জীবাণুমুক্ত রাখার সহজ কার্যকর উপায়",
    image: "/images/blogImage/image2.png",
    uploadDate: "01/10/2025",
  },
  {
    id: 5,
    category: "পরিষ্কার",
    title: "বাড়িতে ইলেকট্রনিক্স যন্ত্রপাতি দীর্ঘস্থায়ী রাখার কার্যকর কৌশলসমূহ",
    image: "/images/blogImage/image3.png",
    uploadDate: "01/10/2025",
  },
  {
    id: 6,
    category: "পরিষ্কার",
    title: "প্রাকৃতিকভাবে ত্বকের সৌন্দর্য ধরে রাখার ৭টি কার্যকর টিপস",
    image: "/images/blogImage/image4.png",
    uploadDate: "01/10/2025",
  },
];

const BlogPage = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="my-28">
        <Container>
          <Title className=" text-gray-800 text-center">পরামর্শ ও টিপস</Title>
          <p className="text-center text-secondary mt-2">
            আপনার জীবনকে আরও সহজ ও ফলপ্রসূ করতে প্রতিদিন নতুন কিছু শিখুন।
          </p>
        </Container>
      </header>

      <Container>
        {/* Hero Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-yellow-200 to-yellow-300 rounded-2xl p-8 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              ঘর সবসময় পরিষ্কার ও গোছানো <br /> রাখার সহজ উপায়
            </h2>
            <button
              aria-label="আরও তথ্য"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2 w-fit transition-colors"
            >
              বিস্তারিত পড়ুন
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="relative">
            <Image
              src="/images/blogImage/image1.png"
              alt="Home organization tips"
              width={500}
              height={400}
              className="w-full h-full object-cover rounded-2xl"
            />
            <div className="absolute inset-0 bg-black/10 rounded-2xl"></div>
          </div>
        </div>
      </Container>
      <div className="bg-gradient-to-b from-[#F4F6F0] to-white rounded-lg">
        <Container className="py-24">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {tips.map((tip) => (
              <BlogCard key={tip.id} tip={tip} />
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default BlogPage;
