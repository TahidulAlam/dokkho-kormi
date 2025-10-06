// components/WelcomeScreen.tsx
import React from "react";

const WelcomeScreen: React.FC = React.memo(() => (
  <div className="flex items-center justify-center h-full bg-gray-50 p-4">
    <div className="text-center max-w-md">
      <div className="mb-6">
        <div className="w-20 h-20 mx-auto bg-green-100 rounded-2xl flex items-center justify-center">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.418 8-9.85 8-.79 0-1.56-.11-2.27-.32C7.06 19.33 4 17.5 4 17.5s1.33-3.06 1.68-4.94c-.21-.71-.32-1.48-.32-2.27C5.36 5.582 8.936 2 13.354 2S21.35 5.582 21.35 10c0 .79-.11 1.56-.32 2.27z"
            />
          </svg>
        </div>
      </div>

      <h2 className="text-xl font-medium text-gray-900 mb-3">
        মেসেজিং সেকশনে স্বাগতম
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        নিরাপত্তা ও সহজতার সাথে যোগাযোগ করুণ। বাম পাশের কন্টাক্ট লিস্ট থেকে
        একজনকে সিলেক্ট করে চ্যাট শুরু করুন।
      </p>
    </div>
  </div>
));

WelcomeScreen.displayName = "WelcomeScreen";
export default WelcomeScreen;
