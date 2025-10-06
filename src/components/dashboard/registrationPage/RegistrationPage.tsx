/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useCallback, useMemo } from "react";
import Image from "next/image";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import Container from "@/components/shared/container/Container";
import Button from "@/components/shared/ui/button/Button";
import Decoration from "@/components/shared/ui/decoration/Decoration";

interface FormData {
  fullName: string;
  email: string;
  password: string;
  rememberMe: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
}

export default function RegistrationPage() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Memoized validation functions
  const validateEmail = useCallback((email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }, []);

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "পূর্ণ নাম প্রয়োজন";
    }

    if (!formData.email.trim()) {
      newErrors.email = "ইমেইল প্রয়োজন";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "অনুগ্রহ করে একটি বৈধ ইমেইল দিন";
    }

    if (!formData.password) {
      newErrors.password = "পাসওয়ার্ড প্রয়োজন";
    } else if (formData.password.length < 6) {
      newErrors.password = "পাসওয়ার্ড অন্তত ৬ অক্ষর হতে হবে";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, validateEmail]);

  // Optimized change handler
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }, []);

  // Toggle password visibility
  const togglePasswordVisibility = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  // Form submission
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!validateForm()) return;

      setIsSubmitting(true);

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        console.log("Registration data:", formData);
        alert("রেজিস্ট্রেশন সফল হয়েছে!");
      } catch (error) {
        console.error("Registration error:", error);
        alert("রেজিস্ট্রেশন ব্যর্থ হয়েছে। আবার চেষ্টা করুন।");
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, validateForm]
  );

  // Memoized form fields
  const fullNameField = useMemo(
    () => (
      <div>
        <label
          htmlFor="fullName"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          পূর্ণ নাম
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="আপনার নাম লিখুন"
          className={`w-full px-4 py-3 text-sm border rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
            errors.fullName
              ? "border-red-400 ring-2 ring-red-200"
              : "border-gray-300 hover:border-gray-400"
          }`}
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
        />
        {errors.fullName && (
          <p id="fullName-error" className="mt-1.5 text-xs text-red-500">
            {errors.fullName}
          </p>
        )}
      </div>
    ),
    [formData.fullName, errors.fullName, handleChange]
  );

  const emailField = useMemo(
    () => (
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          ইমেইল
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="আপনার ইমেইল লিখুন"
          className={`w-full px-4 py-3 text-sm border rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
            errors.email
              ? "border-red-400 ring-2 ring-red-200"
              : "border-gray-300 hover:border-gray-400"
          }`}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-xs text-red-500">
            {errors.email}
          </p>
        )}
      </div>
    ),
    [formData.email, errors.email, handleChange]
  );

  const passwordField = useMemo(
    () => (
      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          পাসওয়ার্ড
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            className={`w-full px-4 py-3 pr-12 text-sm border rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
              errors.password
                ? "border-red-400 ring-2 ring-red-200"
                : "border-gray-300 hover:border-gray-400"
            }`}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
            aria-label={showPassword ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখান"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && (
          <p id="password-error" className="mt-1.5 text-xs text-red-500">
            {errors.password}
          </p>
        )}
      </div>
    ),
    [
      formData.password,
      errors.password,
      showPassword,
      handleChange,
      togglePasswordVisibility,
    ]
  );

  const rememberMeField = useMemo(
    () => (
      <label className="flex items-center cursor-pointer group">
        <input
          type="checkbox"
          name="rememberMe"
          checked={formData.rememberMe}
          onChange={handleChange}
          className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-2 focus:ring-green-500 transition-colors"
        />
        <span className="ml-2 text-sm text-gray-600 group-hover:text-gray-800 transition-colors">
          লগইন সেভ করুন
        </span>
      </label>
    ),
    [formData.rememberMe, handleChange]
  );

  return (
    <Container>
      <div className="flex flex-col lg:flex-row bg-white lg:my-13 my-0 lg:rounded-xl lg:shadow-sm">
        {/* Left side - Image Section */}
        <div className="order-2 lg:order-1 w-full lg:w-3/8 relative h-[100vh] lg:min-h-[740px] lg:h-auto mx-auto">
          <div className="relative w-full h-full rounded-b-xl lg:rounded-l-xl overflow-hidden">
            <Image
              src="/images/logInImage.png"
              alt="Worker illustration"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 38vw"
              placeholder="blur"
              blurDataURL="..."
            />
          </div>
        </div>

        {/* Right side - Registration Form */}
        <div className="order-1 lg:order-2 w-full lg:w-5/8 flex flex-col items-center justify-center p-6 lg:p-8 xl:p-12 relative">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-2 mb-6 lg:hidden">
            {/* Logo Circle */}
            <div className="w-40 h-28 rounded-full flex items-center justify-center">
              <Image src={"/Logo.png"} alt="logo" width={164} height={110} />
            </div>

            {/* Text Content */}
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                "কর্ম ও কর্মী এখানেই"
              </h1>
              <p className="text-gray-600 text-sm">
                আপনার প্রয়োজনীয় প্রতিটি কাজ ও কর্মী খুঁজে নিন
              </p>
            </div>
          </div>

          {/* Decorations */}
          <Decoration
            src="/vector/Ellipse11.png"
            alt="Decoration Top Left"
            preset="topLeft"
            style="z-0 opacity-50"
          />

          <div className="w-full max-w-md shadow rounded-2xl bg-white z-10">
            <div className="p-6 lg:p-8">
              <div className="mb-8">
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                  অ্যাকাউন্ট তৈরি করুন
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  নিবন্ধন করুন এবং দক্ষকর্মীতে আপনার প্রোফাইল তৈরি করে আরও বেশি
                  কাজের সুযোগ পান।
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {fullNameField}
                {emailField}
                {passwordField}

                <div className="flex items-center justify-between pt-2">
                  {rememberMeField}
                  <button
                    type="button"
                    onClick={() => alert("পাসওয়ার্ড রিসেট পেজে যাচ্ছেন...")}
                    className="text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
                  >
                    পাসওয়ার্ড ভুলে গেছেন?
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-center text-sm text-gray-600 pt-4 border-gray-100">
                      আগে থেকেই অ্যাকাউন্ট আছে?{" "}
                      <button
                        type="button"
                        onClick={() => alert("লগইন পেজে যাচ্ছেন...")}
                        className="text-green-600 hover:text-green-700 font-semibold transition-colors focus:outline-none focus:underline"
                      >
                        লগইন করুন
                      </button>
                    </p>
                  </div>
                  <div>
                    <Button
                      className="flex items-center justify-between gap-3"
                      type="submit"
                      disabled={isSubmitting}
                    >
                      <span>
                        {isSubmitting ? "সাইন আপ হচ্ছে..." : "সাইন আপ"}
                      </span>
                      {!isSubmitting && <ArrowRight size={18} />}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <Decoration
            src="/vector/Ellipse112.png"
            alt="Decoration Bottom Right"
            preset="bottomRight"
            style="z-0 opacity-80"
          />
        </div>
      </div>
    </Container>
  );
}
