// import useEnToBnNum from "@/hooks/useEnToBnNum";
// import { UserProfile } from "@/types/profile";
// import Image from "next/image";
// import Link from "next/link";
// import React from "react";
// import { GoArrowUpRight } from "react-icons/go";

// export type ProfileCardUser = Pick<
//   UserProfile,
//   | "id"
//   | "name"
//   | "rating"
//   | "profileImage"
//   | "address"
//   | "experience"
//   | "completedJobs"
// >;
// export interface ProfileCardProps {
//   user: UserProfile;
// }
// const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
//   const rating = user.rating ? user.rating : 0;
//   const convert = useEnToBnNum();
//   const stars = Array.from({ length: 5 }, (_, index) => {
//     if (rating >= index + 1) {
//       return "full";
//     } else if (rating > index && rating < index + 1) {
//       return "half";
//     } else {
//       return "empty";
//     }
//   });

//   return (
//     <div className=" bg-white rounded-xl lg:p-4 p-2 border border-strok h-auto flex flex-col items-center justify-between text-center ml-1.5 lg:ml-0">
//       {/* user Image */}
//       <div className="flex items-start w-full gap-3">
//         <div className="">
//           {user?.profileImage ? (
//             <div className="relative w-14 h-14 sm:w-20 sm:h-20 md:w-[140px] md:h-[140px]">
//               <Image
//                 src={user.profileImage}
//                 alt={user.name}
//                 fill
//                 className="object-cover rounded-md mb-3"
//               />
//             </div>
//           ) : (
//             <div className="w-24 h-24 bg-gray-300 mb-3 flex items-center justify-center rounded-full">
//               No Image
//             </div>
//           )}
//         </div>
//         <div className="flex flex-col items-start ">
//           <h3 className="lg:text-lg text-black text-[16px]  font-semibold">
//             {user.name}
//           </h3>
//           {user.address?.occupation && (
//             <p className="lg:text-[16px] text-[14px] text-gray-500 whitespace-nowrap">
//               {user.address?.occupation}
//             </p>
//           )}
//           <div className="flex flex-col items-start lg:mt-3 mt-0">
//             <div className="lg:block hidden">
//               {stars.map((star, index) => (
//                 <span key={index} className="text-yellow-500 ">
//                   {star === "full" ? "★" : "☆"}
//                 </span>
//               ))}
//             </div>
//             <div className="flex items-center">
//               <span className="text-yellow-500 block lg:hidden">★</span>
//               {user.rating && (
//                 <span className="text-gray-500 text-sm">
//                   ({convert(user.rating)})
//                 </span>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Rating */}

//       {/* Experience & Total Work */}
//       <div className="flex flex-col items-start w-full lg:my-6 my-3 gap-1">
//         {user.experience && (
//           <div className="flex justify-start items-center gap-2">
//             <div className="lg:mt-2 mt-0">
//               <Image
//                 src="/icons/duration.svg"
//                 alt="duration"
//                 width={12}
//                 height={12}
//               />
//             </div>
//             <p className="lg:mt-2 mt-0 text-gray-400 lg:text-[16px] text-sm text-start">
//               {convert(user.experience)} বছরের অভিজ্ঞতা
//             </p>
//           </div>
//         )}

//         {user.completedJobs && (
//           <div className="flex justify-start items-center gap-2">
//             <div className="lg:mt-2 mt-0">
//               <Image
//                 src="/icons/check-3.svg"
//                 alt="duration"
//                 width={12}
//                 height={12}
//               />
//             </div>
//             <p className="lg:mt-2 mt-0 text-gray-400 lg:text-[16px] text-sm text-start">
//               {convert(user.completedJobs)} টি কাজ সম্পন্ন
//             </p>
//           </div>
//         )}

//         {user.address?.district && (
//           <div className="flex justify-start items-center gap-2">
//             <div className="lg:mt-2 mt-0">
//               <Image
//                 src="/icons/marker-2.svg"
//                 alt="duration"
//                 width={12}
//                 height={12}
//               />
//             </div>
//             <p className="lg:mt-2 mt-0 text-gray-400 text-sm lg:text-[16px] text-start">
//               {user.address?.district}
//             </p>
//           </div>
//         )}
//       </div>
//       <div>
//         <Link
//           href={`/home/profile/${user.id}`}
//           className="flex justify-between lg:h-[52px] lg:w-[273px] w-[147px] h-9  bg-strok border border-sectionBGhover items-center rounded-full"
//         >
//           <div className="w-3/4">
//             <h1 className="lg:text-[16px] text-sm text-black">
//               প্রোফাইল দেখুন
//             </h1>
//           </div>
//           <div className="w-1/4 flex justify-end">
//             <div className="bg-primary  lg:h-[44px] h-8 lg:w-[44px] w-8 lg:mr-1 mr-0.5  rounded-full flex items-center justify-center">
//               <GoArrowUpRight className="text-xl text-white" />
//             </div>
//           </div>
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default ProfileCard;
import useEnToBnNum from "@/hooks/useEnToBnNum";
import { UserProfile } from "@/types/profile";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { GoArrowUpRight } from "react-icons/go";

export type ProfileCardUser = Pick<
  UserProfile,
  | "id"
  | "name"
  | "rating"
  | "profileImage"
  | "address"
  | "experience"
  | "completedJobs"
>;

export interface ProfileCardProps {
  user: UserProfile;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
  const rating = user.rating ? user.rating : 0;
  const convert = useEnToBnNum();

  const stars = Array.from({ length: 5 }, (_, index) => {
    if (rating >= index + 1) {
      return "full";
    } else if (rating > index && rating < index + 1) {
      return "half";
    } else {
      return "empty";
    }
  });

  return (
    <div className="bg-white rounded-xl lg:p-4 md:p-3.5 p-2 border border-sectionBGhover h-auto flex flex-col items-center justify-between text-center ml-1.5 lg:ml-0">
      {/* user Image */}
      <div className="flex items-start w-full gap-3">
        <div className="">
          {user?.profileImage ? (
            <div className="relative w-14 h-14 sm:w-20 sm:h-20 md:w-28 md:h-28 lg:w-[140px] lg:h-[140px]">
              <Image
                src={user.profileImage}
                alt={user.name}
                fill
                className="object-cover rounded-md mb-3"
              />
            </div>
          ) : (
            <div className="w-24 h-24 bg-gray-300 mb-3 flex items-center justify-center rounded-full">
              No Image
            </div>
          )}
        </div>
        <div className="flex flex-col items-start">
          <h3 className="lg:text-lg md:text-[17px] text-black text-[16px] font-semibold">
            {user.name}
          </h3>
          {user.address?.occupation && (
            <p className="lg:text-[16px] md:text-[15px] text-[14px] text-gray-500 whitespace-nowrap">
              {user.address?.occupation}
            </p>
          )}
          <div className="flex flex-col items-start lg:mt-3 md:mt-2 mt-0">
            <div className="lg:block md:block hidden">
              {stars.map((star, index) => (
                <span key={index} className="text-yellow-500">
                  {star === "full" ? "★" : "☆"}
                </span>
              ))}
            </div>
            <div className="flex items-center">
              <span className="text-yellow-500 block lg:hidden md:hidden">
                ★
              </span>
              {user.rating && (
                <span className="text-gray-500 text-sm md:text-base">
                  ({convert(user.rating)})
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Rating */}

      {/* Experience & Total Work */}
      <div className="flex flex-col items-start w-full lg:my-6 md:my-4 my-3 gap-1">
        {user.experience && (
          <div className="flex justify-start items-center gap-2">
            <div className="lg:mt-2 md:mt-1.5 mt-0">
              <Image
                src="/icons/duration.svg"
                alt="duration"
                width={12}
                height={12}
              />
            </div>
            <p className="lg:mt-2 md:mt-1.5 mt-0 text-gray-400 lg:text-[16px] md:text-[15px] text-sm text-start">
              {convert(user.experience)} বছরের অভিজ্ঞতা
            </p>
          </div>
        )}

        {user.completedJobs && (
          <div className="flex justify-start items-center gap-2">
            <div className="lg:mt-2 md:mt-1.5 mt-0">
              <Image
                src="/icons/check-3.svg"
                alt="duration"
                width={12}
                height={12}
              />
            </div>
            <p className="lg:mt-2 md:mt-1.5 mt-0 text-gray-400 lg:text-[16px] md:text-[15px] text-sm text-start">
              {convert(user.completedJobs)} টি কাজ সম্পন্ন
            </p>
          </div>
        )}

        {user.address?.district && (
          <div className="flex justify-start items-center gap-2">
            <div className="lg:mt-2 md:mt-1.5 mt-0">
              <Image
                src="/icons/marker-2.svg"
                alt="duration"
                width={12}
                height={12}
              />
            </div>
            <p className="lg:mt-2 md:mt-1.5 mt-0 text-gray-400 text-sm lg:text-[16px] md:text-[15px] text-start">
              {user.address?.district}
            </p>
          </div>
        )}
      </div>
      <div>
        <Link
          href={`/home/profile/${user.id}`}
          className="flex justify-between lg:h-[52px] md:h-11 lg:w-[273px] md:w-[220px] w-[147px] h-9 bg-strok border border-sectionBGhover items-center rounded-full"
        >
          <div className="w-3/4">
            <h1 className="lg:text-[16px] md:text-[15px] text-sm text-black">
              প্রোফাইল দেখুন
            </h1>
          </div>
          <div className="w-1/4 flex justify-end">
            <div className="bg-primary lg:h-[44px] md:h-9 h-8 lg:w-[44px] md:w-9 w-8 lg:mr-1 md:mr-0.5 mr-0.5 rounded-full flex items-center justify-center">
              <GoArrowUpRight className="text-xl text-white" />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ProfileCard;
// import useEnToBnNum from "@/hooks/useEnToBnNum";
// import { UserProfile } from "@/types/profile";
// import Image from "next/image";
// import Link from "next/link";
// import React from "react";
// import { GoArrowUpRight } from "react-icons/go";

// export type ProfileCardUser = Pick<
//   UserProfile,
//   | "id"
//   | "name"
//   | "rating"
//   | "profileImage"
//   | "address"
//   | "experience"
//   | "completedJobs"
// >;

// export interface ProfileCardProps {
//   user: UserProfile;
// }

// const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
//   const rating = user.rating ? user.rating : 0;
//   const convert = useEnToBnNum();

//   const stars = Array.from({ length: 5 }, (_, index) => {
//     if (rating >= index + 1) {
//       return "full";
//     } else if (rating > index && rating < index + 1) {
//       return "half";
//     } else {
//       return "empty";
//     }
//   });

//   return (
//     <div className="bg-white rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 border border-strok h-full flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300 mx-2">
//       {/* User Profile Header */}
//       <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-5">
//         {/* Profile Image */}
//         <div className="flex-shrink-0">
//           {user?.profileImage ? (
//             <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28">
//               <Image
//                 src={user.profileImage}
//                 alt={user.name}
//                 fill
//                 className="object-cover rounded-lg"
//                 sizes="(max-width: 640px) 64px, (max-width: 768px) 80px, (max-width: 1024px) 96px, 112px"
//               />
//             </div>
//           ) : (
//             <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-gray-200 flex items-center justify-center rounded-lg">
//               <span className="text-xs sm:text-sm text-gray-400">No Image</span>
//             </div>
//           )}
//         </div>

//         {/* User Info */}
//         <div className="flex-1 min-w-0">
//           <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-black mb-1 truncate">
//             {user.name}
//           </h3>

//           {user.address?.occupation && (
//             <p className="text-sm sm:text-base md:text-lg text-gray-500 mb-2 truncate">
//               {user.address.occupation}
//             </p>
//           )}

//           {/* Rating Section */}
//           <div className="flex items-center gap-2 mt-2 sm:mt-3">
//             {/* Desktop: Show all stars */}
//             <div className="hidden md:flex items-center">
//               {stars.map((star, index) => (
//                 <span
//                   key={index}
//                   className="text-yellow-500 text-lg lg:text-xl"
//                 >
//                   {star === "full" ? "★" : "☆"}
//                 </span>
//               ))}
//             </div>

//             {/* Mobile & Tablet: Show single star with rating */}
//             <div className="flex items-center gap-1 md:hidden">
//               <span className="text-yellow-500 text-base sm:text-lg">★</span>
//               {user.rating && (
//                 <span className="text-gray-600 text-sm sm:text-base font-medium">
//                   {convert(user.rating)}
//                 </span>
//               )}
//             </div>

//             {/* Desktop: Show rating next to stars */}
//             {user.rating && (
//               <span className="hidden md:inline-block text-gray-600 text-sm lg:text-base ml-1">
//                 ({convert(user.rating)})
//               </span>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* User Details */}
//       <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-5 md:mb-6">
//         {user.experience && (
//           <div className="flex items-center gap-2 sm:gap-3">
//             <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 relative">
//               <Image
//                 src="/icons/duration.svg"
//                 alt="duration"
//                 fill
//                 className="object-contain"
//               />
//             </div>
//             <p className="text-gray-500 text-sm sm:text-base md:text-lg">
//               {convert(user.experience)} বছরের অভিজ্ঞতা
//             </p>
//           </div>
//         )}

//         {user.completedJobs && (
//           <div className="flex items-center gap-2 sm:gap-3">
//             <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 relative">
//               <Image
//                 src="/icons/check-3.svg"
//                 alt="completed jobs"
//                 fill
//                 className="object-contain"
//               />
//             </div>
//             <p className="text-gray-500 text-sm sm:text-base md:text-lg">
//               {convert(user.completedJobs)} টি কাজ সম্পন্ন
//             </p>
//           </div>
//         )}

//         {user.address?.district && (
//           <div className="flex items-center gap-2 sm:gap-3">
//             <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 relative">
//               <Image
//                 src="/icons/marker-2.svg"
//                 alt="location"
//                 fill
//                 className="object-contain"
//               />
//             </div>
//             <p className="text-gray-500 text-sm sm:text-base md:text-lg truncate">
//               {user.address.district}
//             </p>
//           </div>
//         )}
//       </div>

//       {/* View Profile Button */}
//       <Link
//         href={`/home/profile/${user.id}`}
//         className="flex items-center justify-between  w-[127px] md:w-[90%] lg:w-full h-10 sm:h-11 md:h-12 lg:h-14 px-2 sm:px-3 bg-strok border border-sectionBGhover rounded-full hover:bg-gray-50 transition-colors duration-200 group"
//       >
//         <span className="text-black text-sm sm:text-base md:text-lg font-medium flex-1 text-center">
//           প্রোফাইল দেখুন
//         </span>
//         <div className="flex-shrink-0 bg-primary w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200 -mr-1 md:-mr-2">
//           <GoArrowUpRight className="text-white text-base sm:text-lg md:text-xl lg:text-2xl" />
//         </div>
//       </Link>
//     </div>
//   );
// };

// export default ProfileCard;
