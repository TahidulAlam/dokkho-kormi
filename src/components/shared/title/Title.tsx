import React, { ReactNode } from "react";

export interface TitleProps {
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "4xl" | "5xl";
  color?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

const Title: React.FC<TitleProps> = ({
  children,
  size = "4xl",
  color = "text-black",
  align = "center",
  className = "",
}) => {
  const sizeMap: Record<string, string> = {
    sm: "text-sm md:text-sm",
    md: "text-base md:text-base",
    lg: "text-lg md:text-lg",
    xl: "text-xl md:text-xl",
    "2xl": "text-xl md:text-2xl",
    "4xl": "text-2xl md:text-4xl",
    "5xl": "text-3xl md:text-5xl",
  };

  const alignMap: Record<string, string> = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <h1
      className={`${sizeMap[size]} ${color} ${alignMap[align]} font-semibold ${className}`}
    >
      {children}
    </h1>
  );
};

export default Title;
