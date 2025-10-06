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
    <div className=" bg-white rounded-xl lg:p-4 p-2 border border-strok h-auto flex flex-col items-center justify-between text-center ml-1.5 lg:ml-0">
      {/* user Image */}
      <div className="flex items-start w-full gap-3">
        <div className="">
          {user?.profileImage ? (
            <div className="relative w-14 h-14 sm:w-20 sm:h-20 md:w-[140px] md:h-[140px]">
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
        <div className="flex flex-col items-start ">
          <h3 className="lg:text-lg text-black text-[16px]  font-semibold">
            {user.name}
          </h3>
          {user.address?.occupation && (
            <p className="lg:text-[16px] text-[14px] text-gray-500 whitespace-nowrap">
              {user.address?.occupation}
            </p>
          )}
          <div className="flex flex-col items-start lg:mt-3 mt-0">
            <div className="lg:block hidden">
              {stars.map((star, index) => (
                <span key={index} className="text-yellow-500 ">
                  {star === "full" ? "★" : "☆"}
                </span>
              ))}
            </div>
            <div className="flex items-center">
              <span className="text-yellow-500 block lg:hidden">★</span>
              {user.rating && (
                <span className="text-gray-500 text-sm">
                  ({convert(user.rating)})
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Rating */}

      {/* Experience & Total Work */}
      <div className="flex flex-col items-start w-full lg:my-6 my-3 gap-1">
        {user.experience && (
          <div className="flex justify-start items-center gap-2">
            <div className="lg:mt-2 mt-0">
              <Image
                src="/icons/duration.svg"
                alt="duration"
                width={12}
                height={12}
              />
            </div>
            <p className="lg:mt-2 mt-0 text-gray-400 lg:text-[16px] text-sm text-start">
              {convert(user.experience)} বছরের অভিজ্ঞতা
            </p>
          </div>
        )}

        {user.completedJobs && (
          <div className="flex justify-start items-center gap-2">
            <div className="lg:mt-2 mt-0">
              <Image
                src="/icons/check-3.svg"
                alt="duration"
                width={12}
                height={12}
              />
            </div>
            <p className="lg:mt-2 mt-0 text-gray-400 lg:text-[16px] text-sm text-start">
              {convert(user.completedJobs)} টি কাজ সম্পন্ন
            </p>
          </div>
        )}

        {user.address?.district && (
          <div className="flex justify-start items-center gap-2">
            <div className="lg:mt-2 mt-0">
              <Image
                src="/icons/marker-2.svg"
                alt="duration"
                width={12}
                height={12}
              />
            </div>
            <p className="lg:mt-2 mt-0 text-gray-400 text-sm lg:text-[16px] text-start">
              {user.address?.district}
            </p>
          </div>
        )}
      </div>
      <div>
        <Link
          href={`/home/profile/${user.id}`}
          className="flex justify-between lg:h-[52px] lg:w-[273px] w-[147px] h-9  bg-strok border border-sectionBGhover items-center rounded-full"
        >
          <div className="w-3/4">
            <h1 className="lg:text-[16px] text-sm text-black">
              প্রোফাইল দেখুন
            </h1>
          </div>
          <div className="w-1/4 flex justify-end">
            <div className="bg-primary  lg:h-[44px] h-8 lg:w-[44px] w-8 lg:mr-1 mr-0.5  rounded-full flex items-center justify-center">
              <GoArrowUpRight className="text-xl text-white" />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ProfileCard;
