"use client";

import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";

interface PolicySection {
  id: string;
  title: string;
  content: string[];
}

const sections: PolicySection[] = [
  {
    id: "data-collection",
    title: "তথ্য সংগ্রহ ও ব্যবহার",
    content: [
      "আমরা আমাদের ব্যবহারকারীদের কাছ থেকে বিভিন্ন ধরনের তথ্য সংগ্রহ করি, যা আমাদের সেবা প্রদানের জন্য অত্যাবশ্যক।",
      "সমস্ত তথ্য সংগ্রহ সঠিক নীতি ও অনুমোদিত প্রক্রিয়ার মাধ্যমে সম্পন্ন হয়।",
    ],
  },
  {
    id: "privacy-policy",
    title: "গোপনীয়তা ও মেসেজিং",
    content: [
      "আপনার তথ্য আমাদের জন্য সর্বোচ্চ গোপনীয়। নিরাপত্তা মানদণ্ড বজায় রেখে ব্যক্তিগত তথ্য সংরক্ষণ করা হয়।",
    ],
  },
  {
    id: "security",
    title: "নিরাপত্তা ও তথ্য সুরক্ষা",
    content: [
      "আপনার তথ্য এনক্রিপশন ও সুরক্ষিত প্রযুক্তির মাধ্যমে সংরক্ষিত থাকে। অননুমোদিত প্রবেশ রোধে আমরা প্রযুক্তি ব্যবহার করি।",
    ],
  },
  {
    id: "user-agreement",
    title: "ব্যবহারকারী ব্যবস্থাপনা",
    content: [
      "ব্যবহারকারীর অ্যাকাউন্ট ও প্রোফাইল ব্যবস্থাপনার নিয়মাবলী সংরক্ষিত আছে। আপনার সম্মতি ছাড়া কোনো পরিবর্তন হবে না।",
    ],
  },
  {
    id: "guidelines",
    title: "নিয়মাবলী ও তথ্য সংরক্ষণ",
    content: [
      "আমাদের নিয়মাবলী ও তথ্য সংরক্ষণ নীতি সময়ে সময়ে হালনাগাদ করা হয়।",
    ],
  },
  {
    id: "terms",
    title: "নীতিমালা ও শর্তাবলী",
    content: [
      "আমাদের সেবা ব্যবহারের শর্তাবলী ব্যবহারকারীদের অবগতির জন্য প্রদান করা হয়।",
    ],
  },
  {
    id: "contact",
    title: "যোগাযোগ ও প্রতিক্রিয়া",
    content: ["আপনার মতামত বা প্রশ্নের জন্য আমাদের সাথে যোগাযোগ করতে পারেন।"],
  },
  {
    id: "updates",
    title: "নীতিমালার পরিবর্তন",
    content: [
      "প্রয়োজন অনুযায়ী নীতিমালার পরিবর্তন করা হতে পারে এবং ব্যবহারকারীদের জানানো হবে।",
    ],
  },
  {
    id: "other",
    title: "অন্যান্য সংস্থা",
    content: [
      "তৃতীয় পক্ষের সেবা সংক্রান্ত তথ্য আলাদা নীতিমালার আওতায় হতে পারে।",
    ],
  },
];

export default function PrivacyPolicyPage() {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter sections based on title or content
  const filteredSections = useMemo(() => {
    if (!searchTerm.trim()) return sections;
    const term = searchTerm.toLowerCase();
    return sections.filter(
      (s) =>
        s.title.toLowerCase().includes(term) ||
        s.content.some((c) => c.toLowerCase().includes(term))
    );
  }, [searchTerm]);

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-10 bg-white">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          গোপনীয়তা ও নীতি
        </h1>
        <p className="text-green-600 text-sm lg:text-base">
          শেষ আপডেট: ০১ সেপ্টেম্বর, ২০২৫
        </p>
      </header>

      {/* Search Box */}
      <div className="relative max-w-md mx-auto mb-10">
        <label htmlFor="policy-search" className="sr-only">
          Search policy topics
        </label>
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          id="policy-search"
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="যে কোনও বিষয় খুঁজুন..."
          className="block w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-1/4">
          <nav className="bg-gray-50 p-5 rounded-xl shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4">বিষয় সমূহ</h3>
            {filteredSections.length > 0 ? (
              <ul className="space-y-2 text-sm">
                {filteredSections.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block px-2 py-1 text-blue-600 rounded hover:bg-blue-50 hover:underline transition"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">কোনো ফলাফল পাওয়া যায়নি</p>
            )}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="lg:w-3/4 space-y-12">
          {filteredSections.length > 0 ? (
            filteredSections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-4">
                  {section.title}
                </h2>
                {section.content.map((para, i) => (
                  <p key={i} className="text-gray-700 leading-7 mb-4">
                    {para}
                  </p>
                ))}
              </section>
            ))
          ) : (
            <p className="text-gray-500">
              আপনার খোঁজার সাথে মিলে এমন কোনো বিষয় নেই।
            </p>
          )}
        </main>
      </div>
    </div>
  );
}
