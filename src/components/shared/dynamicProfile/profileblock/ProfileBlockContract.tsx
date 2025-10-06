/* eslint-disable @typescript-eslint/no-unused-vars */
import { UserData, UserProfile } from "@/types/profile";
import { LockIcon, MessageCircle, PhoneCall } from "lucide-react";
import React from "react";
import Button from "../../ui/button/Button";

interface ProfileBlockContractProps {
  profile?: UserProfile;
  userType: UserData["userType"];
}
const ProfileBlockContract: React.FC<ProfileBlockContractProps> = ({
  profile,
  userType,
}) => {
  return (
    <div>
      <div className="flex flex-col justify-around border border-strok items-center gap-1 text-xs text-gray-600 mb-3 p-2 bg-gradient-to-b from-[#F4F6F0] to-white rounded-lg lg:h-[212px] ">
        <div className="grid grid-cols-2 gap-2 mb-3 mt-5 mx-11">
          <button className="flex bg-white items-center justify-center gap-1 py-2 px-4 border border-dashed border-primary text-primary rounded text-xs w-32">
            <PhoneCall className="w-3 h-3" />
            <span className="text-primary">
              {profile?.isContactLocked ? "01** ***** **" : profile?.phone}
            </span>
          </button>
          <button className="flex bg-white items-center justify-center gap-1 py-2 px-4 border border-dashed border-primary text-primary rounded text-xs w-32">
            <MessageCircle className="w-3 h-3" />
            <span className="text-primary">ম্যাসেজ</span>
          </button>
        </div>
        {profile?.isContactLocked ? (
          <>
            <span>
              যোগাযোগের তথ্য লক করা। ১০ ক্রেডিট ব্যবহার করে আনলক করুন।
            </span>
            <div className="mt-6">
              <Button variant="secondary" size="md">
                <LockIcon className="w-3 h-3" /> তথ্য দেখুন
              </Button>
            </div>
          </>
        ) : (
          <span>যোগাযোগ করুন সরাসরি</span>
        )}
      </div>
    </div>
  );
};

export default ProfileBlockContract;
