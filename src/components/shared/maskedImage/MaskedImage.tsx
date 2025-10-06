"use client";
import Image from "next/image";
import React from "react";

type MaskVariant = "full" | "split-horizontal" | "split-vertical" | "split-4";

interface MaskedImageProps {
  src: string | undefined;
  alt: string;
  variant?: MaskVariant;
  gap?: number;
  radius?: number;
  className?: string;
  sizes?: string;
}

export default function MaskedImage({
  src,
  alt,
  variant = "full",
  gap = 10,
  radius = 0,
  className = "",
  sizes = "100vw",
}: MaskedImageProps) {
  const clipPaths: Record<MaskVariant, string[]> = {
    full: [],
    "split-horizontal": [
      `polygon(0 0, 100% 0, 100% calc(50% - ${gap / 2}px), 0 calc(50% - ${
        gap / 2
      }px))`,
      `polygon(0 calc(50% + ${gap / 2}px), 100% calc(50% + ${
        gap / 2
      }px), 100% 100%, 0 100%)`,
    ],
    "split-vertical": [
      `polygon(0 0, calc(50% - ${gap / 2}px) 0, calc(50% - ${
        gap / 2
      }px) 100%, 0 100%)`,
      `polygon(calc(50% + ${gap / 2}px) 0, 100% 0, 100% 100%, calc(50% + ${
        gap / 2
      }px) 100%)`,
    ],
    "split-4": [
      `polygon(0 0, calc(50% - ${gap / 2}px) 0, calc(50% - ${
        gap / 2
      }px) calc(50% - ${gap / 2}px), 0 calc(50% - ${gap / 2}px))`,
      `polygon(calc(50% + ${gap / 2}px) 0, 100% 0, 100% calc(50% - ${
        gap / 2
      }px), calc(50% + ${gap / 2}px) calc(50% - ${gap / 2}px))`,
      `polygon(0 calc(50% + ${gap / 2}px), calc(50% - ${
        gap / 2
      }px) calc(50% + ${gap / 2}px), calc(50% - ${gap / 2}px) 100%, 0 100%)`,
      `polygon(calc(50% + ${gap / 2}px) calc(50% + ${
        gap / 2
      }px), 100% calc(50% + ${gap / 2}px), 100% 100%, calc(50% + ${
        gap / 2
      }px) 100%)`,
    ],
  };

  const regions = clipPaths[variant];
  const isFull = variant === "full";

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ borderRadius: radius }}
    >
      {isFull ? (
        <Image
          src={src ?? ""}
          alt={alt}
          fill
          className="object-cover"
          objectFit="cover"
          sizes={sizes}
        />
      ) : (
        regions.map((clip, index) => (
          <div
            key={index}
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: clip }}
          >
            <Image
              src={src ?? ""}
              alt={alt}
              fill
              className="object-cover"
              objectFit="cover"
              sizes={sizes}
            />
          </div>
        ))
      )}
    </div>
  );
}
