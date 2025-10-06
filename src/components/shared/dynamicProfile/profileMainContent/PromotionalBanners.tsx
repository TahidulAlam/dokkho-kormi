// components/PromotionalBanners.tsx

import React from "react";

const PromotionalBanners: React.FC = () => {
  return (
    <div className="space-y-4">
      {/* Live Streaming Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-lg p-4 text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="text-sm font-bold mb-1">Live</div>
          <div className="text-sm font-bold mb-1">Streaming</div>
          <div className="text-sm font-bold mb-3">Stars Now</div>
          <button className="bg-white text-purple-600 px-3 py-1 rounded text-xs font-medium">
            Stream
          </button>
        </div>
        <div className="absolute -right-8 -top-8 w-20 h-20 bg-yellow-300 rounded-full opacity-80"></div>
      </div>

      {/* Discount Banner */}
      <div className="bg-gradient-to-r from-green-600 to-pribg-primary rounded-lg p-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-bold mb-1">৫০%</div>
            <div className="text-xs">ছাড় পাবেন</div>
            <div className="text-xs">সব খাবার</div>
          </div>
          <button className="bg-yellow-400 text-green-700 px-3 py-1 rounded text-xs font-bold">
            অর্ডার করুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromotionalBanners;
