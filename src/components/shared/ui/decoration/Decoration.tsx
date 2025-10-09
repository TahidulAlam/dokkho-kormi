// "use client";

// import Image from "next/image";
// import React, { ReactNode } from "react";

// type PositionPreset =
//   | "topLeft"
//   | "topRight"
//   | "bottomLeft"
//   | "bottomRight"
//   | "center"
//   | "leftCenter"
//   | "rightCenter"
//   | "custom";

// interface DecorationProps {
//   src?: string;
//   alt?: string;
//   width?: number;
//   height?: number;
//   preset?: PositionPreset;
//   position?: string; // only if preset="custom"
//   transform?: string;
//   style?: string;
//   className?: string;
//   children?: ReactNode;
// }

// const positionPresets: Record<Exclude<PositionPreset, "custom">, string> = {
//   topLeft: "top-2 left-2 lg:-top-5 lg:-left-5",
//   topRight: "top-2 right-2 lg:-top-5 lg:-right-5",
//   bottomLeft: "bottom-2 left-2 lg:-bottom-5 lg:-left-5",
//   bottomRight: "bottom-2 right-2 lg:-bottom-5 lg:-right-5",
//   center:
//     "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 lg:top-1/3 lg:left-1/2",
//   leftCenter: "top-1/2 left-2 -translate-y-1/2 lg:left-20",
//   rightCenter: "top-1/2 right-2 -translate-y-1/2 lg:right-20",
// };

// const Decoration: React.FC<DecorationProps> = ({
//   src,
//   alt = "Decoration",
//   width = 400,
//   height = 400,
//   preset = "bottomLeft",
//   position = "",
//   transform = "",
//   style = "z-0 opacity-80",
//   className = "",
//   children,
// }) => {
//   const resolvedPosition =
//     preset === "custom" ? position : positionPresets[preset] || "";

//   return (
//     <div
//       className={`absolute overflow-hidden pointer-events-none select-none ${resolvedPosition} ${transform} ${style} ${className}`}
//     >
//       {src ? (
//         <Image src={src} alt={alt} width={width} height={height} priority />
//       ) : (
//         children
//       )}
//     </div>
//   );
// };

// export default Decoration;
"use client";

import Image from "next/image";
import React, { ReactNode } from "react";

type PositionPreset =
  | "topLeft"
  | "topRight"
  | "bottomLeft"
  | "bottomRight"
  | "center"
  | "leftCenter"
  | "rightCenter"
  | "custom";

type ResponsiveBehavior =
  | "always-visible"
  | "hidden-on-mobile"
  | "hidden-on-tablet"
  | "custom";

type OpacityLevel = "none" | "low" | "medium" | "high" | "full" | "custom";

interface DecorationProps {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  preset?: PositionPreset;
  position?: string;
  transform?: string;
  style?: string;
  className?: string;
  children?: ReactNode;
  responsive?: ResponsiveBehavior;
  responsiveClasses?: string;
  opacity?: OpacityLevel;
  customOpacity?: string;
}

const positionPresets: Record<Exclude<PositionPreset, "custom">, string> = {
  topLeft: "top-0 left-0 lg:top-4 lg:left-4",
  topRight: "top-0 right-0 lg:top-4 lg:right-4",
  bottomLeft: "bottom-0 left-0 lg:bottom-4 lg:left-4",
  bottomRight: "bottom-0 right-0 lg:bottom-4 lg:right-4",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
  leftCenter: "top-1/2 left-0 -translate-y-1/2 lg:left-4",
  rightCenter: "top-1/2 right-0 -translate-y-1/2 lg:right-4",
};

const responsiveBehaviors: Record<
  Exclude<ResponsiveBehavior, "custom">,
  string
> = {
  "always-visible": "block",
  "hidden-on-mobile": "hidden sm:block",
  "hidden-on-tablet": "hidden md:block",
};

const opacityLevels: Record<Exclude<OpacityLevel, "custom">, string> = {
  none: "opacity-0",
  low: "opacity-20",
  medium: "opacity-50",
  high: "opacity-80",
  full: "opacity-100",
};

const Decoration: React.FC<DecorationProps> = ({
  src,
  alt = "Decoration",
  width = 400,
  height = 400,
  preset = "bottomLeft",
  position = "",
  transform = "",
  style = "z-0",
  className = "",
  children,
  responsive = "hidden-on-mobile",
  responsiveClasses = "",
  opacity = "high",
  customOpacity = "",
}) => {
  const resolvedPosition =
    preset === "custom" ? position : positionPresets[preset] || "";

  const resolvedResponsive =
    responsive === "custom"
      ? responsiveClasses
      : responsiveBehaviors[responsive];

  const resolvedOpacity =
    opacity === "custom" ? customOpacity : opacityLevels[opacity];

  const baseClasses =
    "absolute overflow-hidden pointer-events-none select-none";

  return (
    <div
      className={`${baseClasses} ${resolvedResponsive} ${resolvedPosition} ${transform} ${resolvedOpacity} ${style} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority
          className="w-full h-auto object-contain max-w-[200px] sm:max-w-[300px] lg:max-w-none "
        />
      ) : (
        children
      )}
    </div>
  );
};

export default Decoration;
// "use client";

// import Image from "next/image";
// import React, { ReactNode } from "react";

// type PositionPreset =
//   | "topLeft"
//   | "topRight"
//   | "bottomLeft"
//   | "bottomRight"
//   | "center"
//   | "leftCenter"
//   | "rightCenter"
//   | "custom";

// type ResponsiveBehavior =
//   | "always-visible"
//   | "hidden-on-mobile"
//   | "hidden-on-tablet"
//   | "custom";

// interface DecorationProps {
//   src?: string;
//   alt?: string;
//   width?: number;
//   height?: number;
//   preset?: PositionPreset;
//   position?: string;
//   transform?: string;
//   style?: string;
//   className?: string;
//   children?: ReactNode;
//   responsive?: ResponsiveBehavior;
//   responsiveClasses?: string; // For custom responsive behavior
// }

// const positionPresets: Record<Exclude<PositionPreset, "custom">, string> = {
//   topLeft: "top-0 left-0 lg:top-4 lg:left-4",
//   topRight: "top-0 right-0 lg:top-4 lg:right-4",
//   bottomLeft: "bottom-0 left-0 lg:bottom-4 lg:left-4",
//   bottomRight: "bottom-0 right-0 lg:bottom-4 lg:right-4",
//   center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
//   leftCenter: "top-1/2 left-0 -translate-y-1/2 lg:left-4",
//   rightCenter: "top-1/2 right-0 -translate-y-1/2 lg:right-4",
// };

// const responsiveBehaviors: Record<
//   Exclude<ResponsiveBehavior, "custom">,
//   string
// > = {
//   "always-visible": "block",
//   "hidden-on-mobile": "hidden sm:block",
//   "hidden-on-tablet": "hidden md:block",
// };

// const Decoration: React.FC<DecorationProps> = ({
//   src,
//   alt = "Decoration",
//   width = 400,
//   height = 400,
//   preset = "bottomLeft",
//   position = "",
//   transform = "",
//   style = "z-0 opacity-80",
//   className = "",
//   children,
//   responsive = "hidden-on-mobile",
//   responsiveClasses = "",
// }) => {
//   const resolvedPosition =
//     preset === "custom" ? position : positionPresets[preset] || "";

//   const resolvedResponsive =
//     responsive === "custom"
//       ? responsiveClasses
//       : responsiveBehaviors[responsive];

//   const baseClasses =
//     "absolute overflow-hidden pointer-events-none select-none";

//   return (
//     <div
//       className={`${baseClasses} ${resolvedResponsive} ${resolvedPosition} ${transform} ${style} ${className}`}
//     >
//       {src ? (
//         <Image
//           src={src}
//           alt={alt}
//           width={width}
//           height={height}
//           priority
//           className="w-full h-auto object-contain max-w-[200px] sm:max-w-[300px] lg:max-w-none"
//         />
//       ) : (
//         children
//       )}
//     </div>
//   );
// };

// export default Decoration;
