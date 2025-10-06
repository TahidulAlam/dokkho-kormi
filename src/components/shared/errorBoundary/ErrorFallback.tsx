"use client";

import React from "react";

import { AlertCircle } from "lucide-react";
import PrimaryBtn from "../ui/button/PrimaryBtn";

interface ErrorFallbackProps {
  error?: Error;
  resetErrorBoundary?: () => void;
}

const ErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  resetErrorBoundary,
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] p-6 bg-red-50 rounded-lg shadow-md">
      <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
      <h2 className="text-2xl font-bold text-red-700 mb-2">
        Oops! Something went wrong.
      </h2>
      <p className="text-center text-gray-600 mb-4">
        We&apos;re sorry, but an error occurred while loading this page.
        {error && (
          <span className="block mt-2 text-sm text-red-600">
            Error: {error.message}
          </span>
        )}
      </p>
      {resetErrorBoundary && (
        <PrimaryBtn
          onClick={resetErrorBoundary}
          className="bg-red-500 hover:bg-red-600 text-white"
        >
          Try Again
        </PrimaryBtn>
      )}
      <p className="text-sm text-gray-500 mt-4">
        If the problem persists, please contact support.
      </p>
    </div>
  );
};

export default ErrorFallback;
