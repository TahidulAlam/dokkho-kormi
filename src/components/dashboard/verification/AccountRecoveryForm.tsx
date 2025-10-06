/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

// Zod validation schema
const accountRecoverySchema = z.object({
  emailOrPhone: z
    .string()
    .min(1, "ইমেইল/ফোন প্রয়োজন")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9+\s-()]+$/;
        return emailRegex.test(value) || phoneRegex.test(value);
      },
      { message: "বৈধ ইমেইল বা ফোন নম্বর লিখুন" }
    ),
  verificationCode: z
    .string()
    .length(4, "ভেরিফিকেশন কোড ৪ ডিজিটের হতে হবে")
    .regex(/^[0-9]+$/, "শুধুমাত্র সংখ্যা প্রয়োজন"),
  newPassword: z
    .string()
    .min(8, "নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে")
    .regex(/[A-Z]/, "একটি বড় হাতের অক্ষর প্রয়োজন")
    .regex(/[a-z]/, "একটি ছোট হাতের অক্ষর প্রয়োজন")
    .regex(/[0-9]/, "একটি সংখ্যা প্রয়োজন"),
});

type AccountRecoveryFormData = z.infer<typeof accountRecoverySchema>;

export default function AccountRecoveryForm() {
  const [verificationDigits, setVerificationDigits] = useState([
    "",
    "",
    "",
    "",
  ]);
  const [isCodeSent, setIsCodeSent] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AccountRecoveryFormData>({
    resolver: zodResolver(accountRecoverySchema),
    mode: "onBlur",
  });

  const handleDigitChange = (index: number, value: string) => {
    if (!/^[0-9]*$/.test(value)) return;

    const newDigits = [...verificationDigits];
    newDigits[index] = value.slice(-1);
    setVerificationDigits(newDigits);
    setValue("verificationCode", newDigits.join(""));

    if (value && index < 3) {
      const nextInput = document.getElementById(`digit-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !verificationDigits[index] && index > 0) {
      const prevInput = document.getElementById(`digit-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSendCode = () => {
    const emailOrPhone = (
      document.getElementById("emailOrPhone") as HTMLInputElement
    )?.value;
    if (emailOrPhone) {
      setIsCodeSent(true);
      console.log("Verification code sent to:", emailOrPhone);
    }
  };

  const onSubmit = (data: AccountRecoveryFormData) => {
    console.log("Form submitted:", data);
    alert("অ্যাকাউন্ট রিকভার করা হয়েছে!");
  };

  return (
    <div className=" flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 w-full max-w-lg p-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          অ্যাকাউন্ট রিকভার করুন
        </h1>
        <p className="text-gray-600 text-sm mb-8">
          নিবন্ধন করুন এবং দক্ষকর্মীতে আপনার প্রোফাইল তৈরি করে আরও বেশি কাজের
          সুযোগ পান।
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Email/Phone Field */}
          <div>
            <label
              htmlFor="emailOrPhone"
              className="block text-gray-900 text-sm font-medium mb-2"
            >
              ইমেইল/ ফোন
            </label>
            <div className="relative w-full">
              <input
                id="emailOrPhone"
                type="text"
                {...register("emailOrPhone")}
                placeholder="আপনার সম্পূর্ণ নাম লিখুন"
                className="w-full px-4 py-3 pr-28 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900 placeholder-gray-400"
              />
              <button
                type="button"
                onClick={handleSendCode}
                className="absolute top-1/2 right-1 -translate-y-1/2 px-4 py-3 bg-green-100 text-green-700 rounded-lg font-medium hover:bg-green-200 transition-colors whitespace-nowrap text-sm"
              >
                কোড পাঠান
              </button>
            </div>

            {errors.emailOrPhone && (
              <p className="text-red-500 text-xs mt-1">
                {errors.emailOrPhone.message}
              </p>
            )}
          </div>

          {/* Verification Code Field */}
          <div>
            <label className="block text-gray-900 text-sm font-medium mb-2">
              ভেরিফিকেশন কোড{" "}
              <span className="text-gray-500 font-normal">
                (৪ ডিজিটের কোড দিন)
              </span>
            </label>
            <div className="flex gap-3 mb-1">
              {[0, 1, 2, 3].map((index) => (
                <input
                  key={index}
                  id={`digit-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={verificationDigits[index]}
                  onChange={(e) => handleDigitChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-16 h-16 text-center text-2xl font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                />
              ))}
            </div>
            {errors.verificationCode && (
              <p className="text-red-500 text-xs mt-1">
                {errors.verificationCode.message}
              </p>
            )}
          </div>

          {/* New Password Field */}
          <div>
            <label
              htmlFor="newPassword"
              className="block text-gray-900 text-sm font-medium mb-2"
            >
              নতুন পাসওয়ার্ড দিন
            </label>
            <input
              id="newPassword"
              type="password"
              {...register("newPassword")}
              placeholder="৮ ডিজিটের নতুন পাসওয়ার্ড দিন"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900 placeholder-gray-400"
            />
            {errors.newPassword && (
              <p className="text-red-500 text-xs mt-1">
                {errors.newPassword.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-700 text-white py-3.5 rounded-lg font-medium hover:bg-green-800 transition-colors flex items-center justify-center gap-2 mt-8"
          >
            রিসেট
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
