// // import React from "react";

// // const NextErrorBoundary = () => {
// //   return <div>NextErrorBoundary</div>;
// // };

// // export default NextErrorBoundary;
// "use client";

// import React from "react";
// import { ErrorBoundary, FallbackProps } from "react-error-boundary";
// import ErrorFallback from "./ErrorFallback";

// interface MyErrorBoundaryProps {
//   children: React.ReactNode;
//   fallback?: React.ComponentType<FallbackProps>; // Optional custom fallback
//   onReset?: () => void; // Optional custom reset handler
// }

// export default function MyErrorBoundary({
//   children,
//   fallback: FallbackComponent = ErrorFallback,
//   onReset
// }: MyErrorBoundaryProps) {
//   return (
//     <ErrorBoundary
//       fallbackRender={FallbackComponent} // Use the provided fallback component
//       onReset={onReset}
//       onError={(error, info) => {
//         // Log errors to your error reporting service
//         console.error("Error caught by boundary:", error, info);
//       }}
//     >
//       {children}
//     </ErrorBoundary>
//   );
// }

"use client";

import { ErrorBoundary, FallbackProps } from "react-error-boundary";
import ErrorFallback from "./ErrorFallback";
import React from "react";
interface NextErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<FallbackProps>;
  onReset?: () => void;
}
const NextErrorBoundary = ({
  children,
  fallback: FallbackComponent = ErrorFallback,
  onReset,
}: NextErrorBoundaryProps) => {
  return (
    <ErrorBoundary
      FallbackComponent={FallbackComponent}
      onReset={onReset}
      onError={(error, info) => {
        console.error("Error caught by boundary:", error, info);
      }}
    >
      {children}
    </ErrorBoundary>
  );
};

export default NextErrorBoundary;
