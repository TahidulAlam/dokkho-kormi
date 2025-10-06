"use client";
import React from "react";
import CircularProgress from "../../ui/circularProgress/CircularProgress";
import Button from "../../ui/button/Button";
import { useRouter } from "next/navigation";

const CompleteProfileCard = () => {
  const navigate = useRouter();
  return (
    <div className=" p-6 flex flex-col items-center gap-4 h-auto border border-strok rounded-2xl mb-8">
      {/* Circular Progress */}
      <CircularProgress percentage={55} size={45} strokeWidth={10} />
      <h1 className="text-center text-gray-600">
        এনআইডি আপলোড করে প্রোফাইল ১০০% সম্পূর্ণ করুন এবং কাজের সুযোগ বৃদ্ধি
        করুন।
      </h1>
      <Button
        onClick={() => navigate.push("/dashboard/profile")}
        variant="secondary"
      >
        প্রোফাইল সম্পন্ন করুন
      </Button>
    </div>
  );
};

export default CompleteProfileCard;
