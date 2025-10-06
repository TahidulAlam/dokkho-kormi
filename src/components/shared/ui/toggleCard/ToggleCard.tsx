"use client";
import React from "react";
import clsx from "clsx";
import ToggleSwitch from "../toggleSwitch/ToggleSwitch";

// --- Type Definitions ---
interface ToggleCardProps {
  // --- Core Content ---
  title: React.ReactNode;
  description?: React.ReactNode;

  // --- Toggle State ---
  isToggled: boolean;
  onToggle: () => void;

  // --- Styling ---
  className?: string;
  containerClass?: string;
  titleClass?: string;
  descriptionClass?: string;
  toggleContainerClass?: string;
  toggleText?: string;

  // --- Layout ---
  layout?: "horizontal" | "vertical";
}

// --- Main ToggleCard Component ---
const ToggleCard: React.FC<ToggleCardProps> = ({
  // --- Core Content ---
  title,
  description,

  // --- Toggle State ---
  isToggled,
  onToggle,

  // --- Styling ---
  className = "",
  containerClass = "",
  titleClass = "",
  descriptionClass = "",
  toggleContainerClass = "",
  toggleText = "",

  // --- Layout ---
  layout = "horizontal",
}) => {
  return (
    <div
      className={clsx(
        "flex items-center justify-between py-4 border shadow-xs px-4 rounded-xl border-strok",
        layout === "vertical" && "flex-col items-start gap-3",
        className
      )}
    >
      {/* Content Section */}
      <div className={clsx("flex-1", containerClass)}>
        {title && (
          <h3 className={clsx("font-medium text-gray-800", titleClass)}>
            {title}
          </h3>
        )}
        {description && (
          <p className={clsx("text-sm text-gray-500", descriptionClass)}>
            {description}
          </p>
        )}
      </div>

      {/* Toggle Section */}
      <div className={clsx(toggleContainerClass)}>
        <ToggleSwitch isOn={isToggled} onToggle={onToggle} />{" "}
        {toggleText && toggleText}
      </div>
    </div>
  );
};

export default ToggleCard;
