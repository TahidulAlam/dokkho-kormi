"use client";
import React, { useState } from "react";
import { Check, X } from "lucide-react";
import Container from "../shared/container/Container";

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState("monthly");

  const plans = [
    {
      name: "প্রাথমিক প্ল্যান",
      discount: "5% Off",
      price: "৯৯",
      originalPrice: "১১০",
      period: "",
      description: "মাঝারি আকারের ফার্ম কিন্তু কম সংখ্যক জমির জন্য আদর্শ",
      features: [
        { text: "প্রোফাইল বুস্ট ৭+২ দিনের জন্য", included: true },
        { text: "দৈনিক 50–100 প্রোফাইল ভিজিট", included: true },
        { text: "সার্চ রেজাল্টে অগ্রাধিকার", included: false },
        { text: "দৈনিক রিপোর্ট", included: false },
        { text: "ক্লায়েন্ট মেসেজ প্রায়োরিটি", included: false },
        { text: "প্রোফাইল অ্যানালিটিক্স", included: false },
        { text: "বিশেষ ব্যাজ/ইকন", included: false },
        { text: "কাস্টম ব্র্যান্ডিং", included: false },
      ],
      buttonText: "শুরু করুন এখনই",
    },
    {
      name: "মানসম্মত প্ল্যান",
      discount: "10% Off",
      price: "১৪৯",
      originalPrice: "",
      period: "/সপ্তাহ",
      description:
        "মাঝারি কৃষিকাজের কাজের জন্য উন্নত ফিচার ও টুল সাহায্য করবে চান আপনার জন্য উপযুক্ত",
      features: [
        { text: "প্রোফাইল বুস্ট ৭+৪ দিনের জন্য", included: true },
        { text: "মৌসুমি ১০০-৩০০ প্রোডাক্টের ডিভিটি", included: true },
        { text: "সার্চ রেজাল্টে অগ্রাধিকার", included: true },
        { text: "দৈনিক রিপোর্ট", included: true },
        { text: "ক্লায়েন্ট মেসেজ প্রায়োরিটি", included: true },
        { text: "প্রোফাইল অ্যানালিটিক্স", included: true },
        { text: "বিশেষ ব্যাজ/ইকন", included: true },
        { text: "কাস্টম ব্র্যান্ডিং", included: true },
      ],
      buttonText: "শুরু করুন এখনই",
      popular: true,
    },
    {
      name: "বিশেষায়িত প্ল্যান",
      discount: "15% Off",
      price: "২৪৯",
      originalPrice: "",
      period: "/মাস",
      description:
        "খুব দামের জন্য প্রতিষ্ঠান তোয়ার ও বিশেষভাবা প্রয়োজন এমন ব্যবসার জন্য উপযুক্ত",
      features: [
        { text: "প্রোফাইল বুস্ট ৭+৬ দিনের জন্য", included: true },
        { text: "মৌসুমি ৫০০-৭০০ প্রোডাক্টের ডিভিটি", included: true },
        { text: "সার্চ রেজাল্টে অগ্রাধিকার", included: true },
        { text: "দৈনিক রিপোর্ট", included: true },
        { text: "ক্লায়েন্ট মেসেজ প্রায়োরিটি", included: true },
        { text: "প্রোফাইল অ্যানালিটিক্স", included: true },
        { text: "বিশেষ ব্যাজ/ইকন", included: true },
        { text: "কাস্টম ব্র্যান্ডিং", included: true },
      ],
      buttonText: "শুরু করুন এখনই",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <Container>
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            আপনার সুবিধাজনক প্ল্যানটি বেছে নিন
          </h1>
          <div className="flex items-center justify-center gap-2 text-green-600 mb-6">
            <span className="text-2xl">🌱</span>
            <p className="text-base sm:text-lg">
              প্রথম ১৪ দিন সম্পূর্ণ বিনামূল্যে ব্যবহার করুন
            </p>
          </div>

          {/* Plan Toggle */}
          <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
            <button
              onClick={() => setSelectedPlan("monthly")}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                selectedPlan === "monthly"
                  ? "bg-yellow-400 text-gray-900"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              মাসিক
            </button>
            <button
              onClick={() => setSelectedPlan("quarterly")}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                selectedPlan === "quarterly"
                  ? "bg-yellow-400 text-gray-900"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              ত্রৈমাসিক
            </button>
            <button
              onClick={() => setSelectedPlan("yearly")}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                selectedPlan === "yearly"
                  ? "bg-yellow-400 text-gray-900"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              বার্ষিক
            </button>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            আপনার চাহিদা অনুযায়ী সঠিক পরিকল্পনা নিন, পরিকল্পনা পরবর্তীতে
            পরিবর্তন বা উন্নীত করা যাবে।
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl border-2 p-6 sm:p-8 transition-all  ${
                plan.popular
                  ? "bg-secondary border-green-700 text-white shadow-xl"
                  : "bg-white border-strok"
              }`}
            >
              {/* Discount Badge */}
              <div className="absolute top-3 left-6">
                <span
                  className={`inline-block px-4 py-1 rounded-full text-sm font-semibold ${
                    plan.popular
                      ? "bg-yellow-400 text-gray-900"
                      : "bg-yellow-400 text-gray-900"
                  }`}
                >
                  {plan.discount}
                </span>
              </div>

              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 right-0">
                  <span className="inline-block px-4 py-2 rounded-tr-lg rounded-bl-lg text-xs font-semibold bg-yellow-400 text-gray-900">
                    Most popular
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3
                className={`text-2xl font-bold mb-3 mt-4 ${
                  plan.popular ? "text-white" : "text-gray-900"
                }`}
              >
                {plan.name}
              </h3>

              {/* Description */}
              <p
                className={`text-sm mb-6 ${
                  plan.popular ? "text-green-100" : "text-gray-600"
                }`}
              >
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-5xl font-bold ${
                      plan.popular ? "text-white" : "text-gray-900"
                    }`}
                  >
                    ৳{plan.price}
                  </span>
                  {plan.originalPrice && (
                    <span
                      className={`text-xl line-through ${
                        plan.popular ? "text-green-300" : "text-gray-400"
                      }`}
                    >
                      ৳{plan.originalPrice}
                    </span>
                  )}
                  {plan.period && (
                    <span
                      className={`text-lg ${
                        plan.popular ? "text-green-100" : "text-gray-600"
                      }`}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all mb-6 ${
                  plan.popular
                    ? "bg-white text-green-700 hover:bg-gray-100"
                    : "bg-white text-gray-900 border-2 border-green-600 hover:bg-green-50"
                }`}
              >
                {plan.buttonText}
              </button>

              {/* Features List */}
              <div className="space-y-6">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 ">
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center  ${
                        feature.included
                          ? plan.popular
                            ? "bg-white"
                            : "bg-green-100"
                          : plan.popular
                          ? "bg-green-800"
                          : "bg-gray-100"
                      }`}
                    >
                      {feature.included ? (
                        <Check
                          className={`w-5 h-5 ${
                            plan.popular ? "text-secondary " : "text-green-600 "
                          }`}
                        />
                      ) : (
                        <X
                          className={`w-3 h-3 ${
                            plan.popular ? "text-green-400" : "text-gray-400"
                          }`}
                        />
                      )}
                    </div>
                    <span
                      className={`text-lg ${
                        feature.included
                          ? plan.popular
                            ? "text-white "
                            : "text-gray-700 "
                          : plan.popular
                          ? "text-green-300 "
                          : "text-gray-400 "
                      }`}
                    >
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
