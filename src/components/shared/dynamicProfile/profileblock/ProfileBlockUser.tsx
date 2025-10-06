// import React from "react";
// import StarRating from "../../ui/starRating/StarRating";
// import Image from "next/image";
// import { UserData, UserProfile } from "@/types/profile";
// import { Share } from "lucide-react";

// interface ProfileBlockUserProps {
//   profile?: UserProfile;
//   userType: UserData["userType"];
// }

// const ProfileBlockUser: React.FC<ProfileBlockUserProps> = ({
//   profile,
//   userType,
// }) => {
//   return (
//     <div>
//       <div className="flex items-start gap-3 mb-4 bg-gradient-to-b from-[#F4F6F0] to-white p-8 border border-strok rounded-lg">
//         <div className="w-24 h-24 rounded flex flex-col items-start justify-center gap-1.5">
//           <Image
//             src={profile?.profileImage ? profile.profileImage : "No image"}
//             height={72}
//             width={72}
//             alt={profile?.name ?? "User profile image"}
//             className="w-20 h-2w-20 object-cover"
//           />
//           <span className="text-black flex items-center gap-2">
//             Share
//             <span>
//               <Share className="w-4 h-4 text-black" />
//             </span>
//           </span>
//         </div>
//         <div className="flex-1">
//           <div className="mb-1 flex flex-col justify-between gap-2">
//             <h1 className="hidden">{userType}</h1>
//             <StarRating
//               rating={profile?.rating ? profile.rating : 0}
//               size="md"
//               showRating
//             />
//             <h2 className="text-2xl font-semibold text-gray-800">
//               {profile?.name}
//             </h2>
//             <p className="text-black  text-sm ">
//               {" "}
//               {profile?.address?.thana},{profile?.address?.upazila},{" "}
//               {profile?.address?.district}{" "}
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="text-xs text-gray-600 mb-4">
//         <p>সেবা প্রদানের এলাকা:</p>
//         <div className="flex flex-wrap gap-1">
//           {profile?.serviceArea?.map((area, index) => (
//             <p key={index}>
//               {area}
//               {index < (profile?.serviceArea?.length ?? 0) - 1 ? ", " : ""}
//             </p>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfileBlockUser;

"use client";

import React from "react";
import StarRating from "../../ui/starRating/StarRating";
import Image from "next/image";
import { UserData, UserProfile } from "@/types/profile";
import { PiPaperPlaneTilt } from "react-icons/pi";
import Button from "../../ui/button/Button";
import { BsThreeDotsVertical } from "react-icons/bs";

interface ProfileBlockUserProps {
  profile?: UserProfile;
  userType: UserData["userType"];
}

const DEFAULT_IMAGE = "/images/default-avatar.png";

const ProfileBlockUser: React.FC<ProfileBlockUserProps> = ({
  profile,
  userType,
}) => {
  const fullAddress = [
    profile?.address?.thana,
    profile?.address?.upazila,
    profile?.address?.district,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-4 bg-gradient-to-b from-[#F4F6F0] to-white p-6 border border-strok rounded-lg">
        <div className="flex flex-col items-start gap-2 w-24">
          <Image
            src={profile?.profileImage || DEFAULT_IMAGE}
            height={80}
            width={80}
            alt={
              profile?.name
                ? `Profile picture of ${profile.name}`
                : "User profile image"
            }
            className="w-20 h-20 rounded-lg object-cover"
          />
          <button
            type="button"
            aria-label="Share profile"
            className="flex items-center gap-1 text-sm text-gray-700 hover:text-black"
          >
            <span>Share</span>
            <PiPaperPlaneTilt className="w-4 h-4 text-secondary" />
          </button>
        </div>

        <div className="flex-1 space-y-2">
          <span className="sr-only">{userType}</span>
          <div className="flex justify-between w-full">
            <StarRating rating={profile?.rating ?? 0} size="md" showRating />
            <Button
              variant="iconOnly"
              size="none"
              className="flex justify-end items-end"
            >
              <BsThreeDotsVertical className="w-5 h-5 " />
            </Button>
          </div>
          <h2 className="text-2xl font-semibold text-gray-800">
            {profile?.name ?? "Unknown User"}
          </h2>
          {fullAddress && (
            <p className="text-sm text-gray-600">{fullAddress}</p>
          )}
        </div>
      </div>

      {profile?.serviceArea && profile.serviceArea.length > 0 && (
        <div className="text-sm text-gray-700">
          <p className="font-medium text-lg mb-4">সেবা প্রদানের এলাকা:</p>
          <ul className="flex flex-wrap gap-1 lg:mb-8 mb-6">
            {profile.serviceArea.map((area, index) => (
              <li
                key={index}
                className="after:content-[','] last:after:content-['']"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ProfileBlockUser;
