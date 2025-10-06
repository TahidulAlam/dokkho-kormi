/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { useEffect, useState } from "react";
import useEnToBnNum from "@/hooks/useEnToBnNum";

interface CircularProgressProps {
  percentage: number; // 0 to 100
  size?: number; // radius of the circle
  strokeWidth?: number;
  className?: string;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  percentage,
  size = 40,
  strokeWidth = 5,
  className = "",
}) => {
  const [progress, setProgress] = useState(0);
  const converter = useEnToBnNum();
  const radius = size;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    setProgress((prev) => {
      const target = (percentage / 100) * circumference;
      let animationFrame: number;

      const animate = () => {
        setProgress((current) => {
          const delta = target - current;
          if (Math.abs(delta) < 0.5) return target;
          return current + delta * 0.1;
        });
        animationFrame = requestAnimationFrame(animate);
      };
      animate();

      return prev;
    });
  }, [percentage, circumference]);

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div
        className="relative"
        style={{ width: size * 2.5, height: size * 2.5 }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle
            className="stroke-current text-gray-200"
            strokeWidth={strokeWidth}
            cx={50}
            cy={50}
            r={radius}
            fill="transparent"
          />
          <circle
            className="stroke-current text-primary"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            cx={50}
            cy={50}
            r={radius}
            fill="transparent"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: circumference - progress,
              transition: "stroke-dashoffset 0.3s ease",
              transform: "rotate(-90deg)",
              transformOrigin: "50% 50%",
            }}
          />
          <text
            x="50"
            y="50"
            fontFamily="lato"
            fontSize="10"
            textAnchor="middle"
            alignmentBaseline="middle"
            className="fill-current text-gray-900"
          >
            {converter(Math.round((progress / circumference) * 100))}%
          </text>
        </svg>
      </div>
    </div>
  );
};

export default CircularProgress;
