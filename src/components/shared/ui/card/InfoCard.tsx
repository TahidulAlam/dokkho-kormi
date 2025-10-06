// "use client";
// import useEnToBnNum from "@/hooks/useEnToBnNum";
// import Image from "next/image";
// import Link from "next/link";
// import { useParams } from "next/navigation";
// import React from "react";
// import Button from "../button/Button";
// import clsx from "clsx";

// interface InfoCardProps {
//   title?: string;
//   recordLabel?: string;
//   value?: number;
//   valueLabel?: string;
//   buttonText?: string;
//   buttonVariant?: "primary" | "secondary" | "outline";
//   buttonClasses?: string;
//   onButtonClick?: () => void;
//   buttonDisabled?: boolean;
//   className?: string;
//   containerClass?: string;
//   titleClass?: string;
//   valueClass?: string;
//   valueLabelClass?: string;
//   cardBg?: string;
//   imageSrc?: string;
//   imageAlt?: string;
//   imageClass?: string;
//   address?: string;
//   showImage?: boolean;
// }

// const InfoCard: React.FC<InfoCardProps> = ({
//   title = "ক্রেডিট",
//   recordLabel = "",
//   value = 0,
//   valueLabel = "ক্রেডিট অবশিষ্ট",
//   buttonText = "কিনুন",
//   buttonClasses = "",
//   buttonVariant = "primary",
//   onButtonClick,
//   buttonDisabled = false,
//   className = "",
//   containerClass = "",
//   titleClass = "",
//   valueClass = "",
//   valueLabelClass = "",
//   cardBg = "bg-card",
//   imageSrc,
//   imageAlt = "",
//   imageClass = "",
//   address = "",
//   showImage = false,
// }) => {
//   const { userId } = useParams<{ userId: string }>();
//   const converter = useEnToBnNum();

//   return (
//     <div
//       className={clsx(
//         cardBg,
//         "rounded-lg p-6 flex flex-col my-2",
//         className,
//         containerClass
//       )}
//     >
//       {recordLabel && (
//         <div className="flex justify-between items-center">
//           <h2 className={clsx("text-lg font-medium text-gray-800", titleClass)}>
//             {title}
//           </h2>
//           <Link
//             href={`/home/${address}/${userId}`}
//             className="text-sm text-gray-600 hover:text-gray-900 transition underline"
//           >
//             {recordLabel}
//           </Link>
//         </div>
//       )}
//       <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-4 lg:gap-0">
//         <div className="flex flex-col justify-between items-center lg:items-start gap-2 lg:h-[175px] h-[120px]">
//           {!recordLabel && (
//             <h2
//               className={clsx("text-lg font-medium text-gray-800", titleClass)}
//             >
//               {title}
//             </h2>
//           )}
//           <div className="flex gap-2 items-baseline lg:my-5 my-2">
//             <span
//               className={clsx("text-3xl font-bold text-gray-900", valueClass)}
//             >
//               {value > 0 && converter(value)}
//             </span>
//             <span className={clsx("text-gray-600", valueLabelClass)}>
//               {valueLabel}
//             </span>
//           </div>
//           <div>
//             <Button
//               onClick={onButtonClick}
//               disabled={buttonDisabled}
//               variant={buttonVariant}
//               className={clsx(
//                 "font-medium rounded-lg transition-colors duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
//                 buttonClasses
//               )}
//             >
//               {buttonText}
//             </Button>
//           </div>
//         </div>
//         {showImage && imageSrc && (
//           <div className="lg:w-1/2 w-full h-32 flex lg:justify-end justify-center items-center">
//             <Image
//               src={imageSrc}
//               alt={imageAlt}
//               width={120}
//               height={120}
//               className={clsx(
//                 "object-cover w-full h-36 rounded-lg",
//                 imageClass
//               )}
//             />
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default InfoCard;

"use client";
import useEnToBnNum from "@/hooks/useEnToBnNum";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React from "react";
import Button from "../button/Button";
import clsx from "clsx";

interface InfoCardProps {
  title?: string;
  recordLabel?: string;
  value?: number;
  valueLabel?: string;
  buttonText?: string;
  buttonVariant?: "primary" | "secondary" | "outline";
  buttonClasses?: string;
  onButtonClick?: () => void;
  buttonDisabled?: boolean;
  className?: string;
  containerClass?: string;
  titleClass?: string;
  valueClass?: string;
  valueLabelClass?: string;
  cardBg?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageClass?: string;
  address?: string;
  showImage?: boolean;
  heightClass?: string;
}

const InfoCard: React.FC<InfoCardProps> = ({
  title = "ক্রেডিট",
  recordLabel = "",
  value = 0,
  valueLabel = "ক্রেডিট অবশিষ্ট",
  buttonText = "কিনুন",
  buttonClasses = "",
  buttonVariant = "primary",
  onButtonClick,
  buttonDisabled = false,
  className = "",
  containerClass = "",
  titleClass = "",
  valueClass = "",
  valueLabelClass = "",
  cardBg = "bg-card",
  imageSrc,
  imageAlt = "",
  imageClass = "",
  address = "",
  showImage = false,

  heightClass = "lg:h-[238px] h-[120px]",
}) => {
  const { userId } = useParams<{ userId: string }>();
  const converter = useEnToBnNum();

  return (
    <div
      className={clsx(
        cardBg,
        "rounded-lg p-6 flex flex-col my-2",
        heightClass,
        className,
        containerClass
      )}
    >
      {recordLabel && (
        <div className="flex justify-between items-center">
          <h2 className={clsx("text-lg font-medium text-gray-800", titleClass)}>
            {title}
          </h2>
          <Link
            href={`/home/${address}/${userId}`}
            className="text-sm text-gray-600 hover:text-gray-900 transition underline"
          >
            {recordLabel}
          </Link>
        </div>
      )}

      <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-4 lg:gap-0 flex-1">
        <div className="flex flex-col justify-between items-center lg:items-start gap-2 flex-1">
          {!recordLabel && (
            <h2
              className={clsx("text-lg font-medium text-gray-800", titleClass)}
            >
              {title}
            </h2>
          )}
          <div className="flex gap-2 items-baseline lg:my-5 my-2">
            <span
              className={clsx("text-3xl font-bold text-gray-900", valueClass)}
            >
              {value > 0 && converter(value)}
            </span>
            <span className={clsx("text-gray-600", valueLabelClass)}>
              {valueLabel}
            </span>
          </div>
          <div>
            <Button
              onClick={onButtonClick}
              disabled={buttonDisabled}
              variant={buttonVariant}
              className={clsx(
                "font-medium rounded-lg transition-colors duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
                buttonClasses
              )}
            >
              {buttonText}
            </Button>
          </div>
        </div>

        {showImage && imageSrc && (
          <div className="lg:w-1/2 w-full h-32 flex lg:justify-end justify-center items-center">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={120}
              height={120}
              className={clsx(
                "object-cover w-full h-36 rounded-lg",
                imageClass
              )}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default InfoCard;
