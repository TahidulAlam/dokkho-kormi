// "use client";
import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "custom";
  size?: "sm" | "md" | "lg" | "ghost";
  isLoading?: boolean;
  fullWidth?: boolean;
  className?: string;
  icon?: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const PrimaryBtn = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
      icon,
      className = "",
      disabled,
      ...props
    },
    ref
  ) => {
    const base = `${className} inline-flex items-center justify-center rounded-md font-medium transition focus:outline-none focus:ring-0 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md`;

    const variants = {
      primary: `${className}  focus:ring-0 border  hover:shadow-md cursor-pointer`,
      secondary: `${className} bg-gray-100 text-gray-700 border  focus:ring-0 hover:shadow-md cursor-pointer`,
      ghost: `${className} bg-gray-100 text-gray-700 border  focus:ring-0 hover:shadow-md cursor-pointer`,
      custom: `${className} cursor-pointer`,
    };

    const sizes = {
      sm: "text-xs px-3 py-1",
      md: "text-md h-[44px] w-[120px]",
      lg: "text-base px-5 py-[8px]",
      ghost: "text-sm px-2 py-1",
    };

    const combinedClass = [
      base,
      variants[variant],
      sizes[size],
      fullWidth ? "w-full" : "",
      icon || isLoading ? "gap-2" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        type="button"
        className={combinedClass}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
        ) : (
          <>
            {icon && <span>{icon}</span>}
            <span className="">{children}</span>
          </>
        )}
      </button>
    );
  }
);

PrimaryBtn.displayName = "Button";

export default PrimaryBtn;
