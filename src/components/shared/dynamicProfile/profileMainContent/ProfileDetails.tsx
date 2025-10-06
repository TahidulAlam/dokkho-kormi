import React from "react";
import Title from "../../ui/title/Title";
import { UserProfile } from "@/types/profile";

interface ProfileDetailsProps {
  address?: UserProfile["address"];
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({ address }) => {
  if (!address) {
    return <p className="text-gray-600">কোনো ঠিকানা পাওয়া যায়নি</p>;
  }

  return (
    <div className="border-b border-gray-200 pb-2">
      <Title className="text-start !text-2xl mb-8">ঠিকানার বিবরণ</Title>
      <div className="font-solaimanilipiBold max-w-xl">
        <div className="flex flex-wrap justify-between gap-y-4">
          {/* Left Column */}
          <div className="basis-[50%] lg:space-y-5 space-y-4">
            <div>
              <p className="font-semibold lg:text-md text-sm text-gray-900">
                সম্পূর্ণ নাম
              </p>
              <p className="text-gray-600">{address.fullName}</p>
            </div>
            <div>
              <p className="font-semibold lg:text-md text-sm text-gray-900">
                ইমেইল
              </p>
              <p className="text-gray-600">{address.email}</p>
            </div>
            <div>
              <p className="font-semibold lg:text-md text-sm text-gray-900">
                জেলা
              </p>
              <p className="text-gray-600">{address.district}</p>
            </div>
            <div>
              <p className="font-semibold lg:text-md text-sm text-gray-900 ">
                থানা
              </p>
              <p className="font-bold text-gray-600">{address.thana}</p>
            </div>
          </div>

          {/* Right Column */}
          <div className="basis-[45%] lg:space-y-5 space-y-4">
            <div>
              <p className="font-semibold lg:text-md text-sm text-gray-900">
                পেশা
              </p>
              <p className="text-gray-600">{address.occupation}</p>
            </div>
            <div>
              <p className="font-semibold lg:text-md text-sm text-gray-900">
                ফোন
              </p>
              <p className="text-gray-600">{address.phone}</p>
            </div>
            <div>
              <p className="font-semibold lg:text-md text-sm text-gray-900">
                উপজেলা
              </p>
              <p className="text-gray-600">{address.upazila}</p>
            </div>
            <div>
              <p className="font-semibold lg:text-md text-sm text-gray-900">
                পোস্ট অফিস
              </p>
              <p className="font-bold text-gray-600">{address.postOffice}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetails;
