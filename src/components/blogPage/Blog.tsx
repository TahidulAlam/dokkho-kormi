// components/blogPage/Blog.tsx
import Image from "next/image";
import React from "react";
import Title from "../shared/ui/title/Title";
import BlogCard from "./BlogCard";
import Container from "../shared/container/Container";

// Define section types
export type Section =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; title?: string; items: string[] }
  | { type: "image"; src: string; alt: string; width: number; height: number };

interface BlogProps {
  sections: Section[];
  title?: string;
}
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
];
const Blog: React.FC<BlogProps> = ({ sections, title }) => {
  return (
    <div>
      <article className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Header */}
        {title && (
          <header className="text-center">
            <h1 className="text-xl font-normal text-gray-800 leading-relaxed">
              {title}
            </h1>
          </header>
        )}

        {/* Render Sections */}
        {sections.map((section, index) => {
          switch (section.type) {
            case "heading":
              return (
                <h2
                  key={index}
                  className="text-base font-semibold text-gray-800 mb-2"
                >
                  {section.text}
                </h2>
              );
            case "paragraph":
              return (
                <p key={index} className="text-gray-700 text-sm leading-6">
                  {section.text}
                </p>
              );
            case "list":
              return (
                <div key={index}>
                  {section.title && (
                    <p className="text-gray-700 text-sm font-medium mb-1">
                      {section.title}
                    </p>
                  )}
                  <ul className="text-gray-700 text-sm leading-6 space-y-1 ml-4">
                    {section.items.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>
              );
            case "image":
              return (
                <Image
                  key={index}
                  src={section.src}
                  alt={section.alt}
                  width={section.width}
                  height={section.height}
                  className="w-full lg:w-[900px] lg:h-[550px] h-auto object-cover rounded-lg"
                  priority
                />
              );
            default:
              return null;
          }
        })}
      </article>
      <div className="bg-gradient-to-b from-[#F4F6F0] to-white mx-4 rounded-2xl">
        <Container className="py-24">
          <Title className="text-start !justify-start pb-8">
            আরও কিছু ব্লগ পোস্ট
          </Title>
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

export default Blog;
