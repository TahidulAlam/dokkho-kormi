"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React from "react";

interface ProfileBlockCardProps {
  title?: string;
  recordLabel?: string;
  creditAmount?: number | string;
  creditLabel?: string;
  buttonText?: string;
  buttonColor?: "green" | "blue" | "red" | "purple" | "gray";
  onButtonClick?: () => void;
  buttonDisabled?: boolean;
  className?: string;
  cardBg?: string;
  imageSrc?: string;
  imageAlt?: string;
  showImage?: boolean;
  address?: string;
}

const ProfileBlockCard: React.FC<ProfileBlockCardProps> = ({
  title = "ক্রেডিট",
  recordLabel = "",
  creditAmount = 0,
  creditLabel = "ক্রেডিট অবশিষ্ট",
  buttonText = "কিনুন",
  buttonColor = "green",
  onButtonClick,
  buttonDisabled = false,
  className = "",
  cardBg = "bg-gray-50",
  imageSrc,
  imageAlt = "",
  address = "",
  showImage = false,
}) => {
  const { userId } = useParams<{ userId: string }>();
  const buttonColorClasses = {
    green: "bg-green-600 hover:bg-green-700 focus:ring-green-500",
    blue: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500",
    red: "bg-red-600 hover:bg-red-700 focus:ring-red-500",
    purple: "bg-purple-600 hover:bg-purple-700 focus:ring-purple-500",
    gray: "bg-gray-600 hover:bg-gray-700 focus:ring-gray-500",
  };

  return (
    <div className={`${cardBg} rounded-lg p-6 flex flex-col ${className}`}>
      {recordLabel && (
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-medium text-gray-800">{title}</h2>

          {recordLabel && (
            <Link
              href={`/home/${address}/${userId}`}
              className="text-sm text-gray-600"
            >
              {recordLabel}
            </Link>
          )}
        </div>
      )}

      <div className=" flex justify-between w-full">
        <div className="flex flex-col justify-between gap-2">
          {!recordLabel && (
            <h2 className="text-lg font-medium text-gray-800">{title}</h2>
          )}
          <div className="flex gap-2 items-baseline">
            <span className="text-3xl font-bold text-gray-900">
              {creditAmount}
            </span>
            <span className="text-gray-600">{creditLabel}</span>
          </div>
          <div className="">
            <button
              onClick={onButtonClick}
              disabled={buttonDisabled}
              className={`${buttonColorClasses[buttonColor]} text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {buttonText}
            </button>
          </div>
        </div>
        <div>
          {showImage && imageSrc && (
            <div className="w-full h-32">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={120}
                height={120}
                className="object-cover rounded-lg"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileBlockCard;
