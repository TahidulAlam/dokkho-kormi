import React from "react";

const GlobalLoading = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center px-10 text-center">
      <div className="w-10 h-10 border-4 border-gray-200 border-t-icon rounded-full animate-spin mb-4" />
      <p className="text-gray-100 m-0">Loading...</p>
    </div>
  );
};

export default GlobalLoading;
