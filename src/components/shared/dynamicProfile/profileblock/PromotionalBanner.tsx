"use client";
import React from "react";
import Image from "next/image";
import { CheckCircle2, Info, X, ChevronRight } from "lucide-react";
import Container from "../../container/Container";
import Button from "../../ui/button/Button";

const PromotionalBanner: React.FC = () => {
  const [isVisible, setIsVisible] = React.useState(true);

  if (!isVisible) return null;

  return (
    <Container>
      <div className="bg-white rounded-2xl lg:mt-14 mt-11 border border-gray-200 p-6 flex lg:flex-row flex-col lg:items-center items-start gap-6 relative">
        <div className="flex-shrink-0">
          <div className="lg:w-52 lg:h-40 w-full rounded-xl flex lg:items-center lg:justify-center items-start justify-start overflow-hidden ">
            <Image
              src="/images/blogImage/image1.png"
              alt="image"
              width={212}
              height={160}
              className="lg:w-52 lg:h-40 w-full "
            />
          </div>
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            প্রোফাইল প্রচার, সহজে গ্রাহক
          </h2>
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
            আপনার প্রোফাইল নিয়ে থেকেই কুইজ করুন, যাতে আরও বেশি গ্রাহকের কাছে
            পৌঁছাতে হয় এবং কাজ পাওয়ার সম্ভাবনা বাড়ে।
          </p>

          {/* Features List */}
          <div className="grid lg:grid-cols-2 grid-cols-1 gap-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span className="text-sm text-gray-700">আরও বুকিং পাবেন</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span className="text-sm text-gray-700">
                প্রোফাইল লিষ্ট ও টুকরো পাঠান
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span className="text-sm text-gray-700">
                প্রোফাইল লিষ্ট ও টুকরো পাঠান
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span className="text-sm text-gray-700">আরও বুকিং পাবেন</span>
            </div>
          </div>
        </div>

        {/* Right Side - Action Button */}
        <div className="flex-shrink-0">
          <Button
            variant="secondary"
            className="px-4 py-2 flex items-center gap-1"
          >
            <span>প্রচার</span>
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Top Right Icons */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button className="text-green-600 hover:bg-green-50 p-1.5 rounded-full transition-colors">
            <Info className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="text-gray-400 hover:bg-gray-100 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Container>
  );
};

export default PromotionalBanner;
