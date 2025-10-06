"use client";
import React from "react";
import { UserData, UserProfile } from "@/types/profile";
import ProfileBlockUser from "./ProfileBlockUser";
import ProfileBlockContract from "./ProfileBlockContract";
import InfoCard from "../../ui/card/InfoCard";
import { useRouter } from "next/navigation";
import CompoleteProfileCard from "./CompoleteProfileCard";
import DynamicGridButtons from "../../ui/dynamicGridButtons/DynamicGridButtons";
import { PenIcon } from "lucide-react";
import Button from "../../ui/button/Button";
import ProfileMessengerUI from "./ProfileMessengerUI";
import PromotionalBanner from "./PromotionalBanner";

interface ProfileBlockProps {
  profile?: UserProfile;
  userType: UserData["userType"];
}

const ProfileBlock = ({ profile, userType }: ProfileBlockProps) => {
  const router = useRouter();

  const getButtonData = () => {
    if (!profile) return [];
    return [
      { value: profile.profileReached || 0, label: "প্রোফাইল পৌঁছানো" },
      { value: profile.profileClicked || 0, label: "প্রোফাইল ক্লিক" },
      { value: profile.ongoingJobs || 0, label: "চলমান কাজ" },
      { value: profile.completedJobs || 0, label: "মোট সম্পন্ন কাজ" },
      { value: profile.jobRequested || 0, label: "কাজের অনুরোধ" },
    ];
  };

  return (
    <div className="bg-white rounded-lg border border-strok p-4">
      <ProfileBlockUser userType={userType} profile={profile} />
      <div className="lg:hidden block">
        <PromotionalBanner />
      </div>
      {userType === "worker" && <CompoleteProfileCard />}
      <DynamicGridButtons data={getButtonData()} />
      {userType === "worker" && (
        <div className="bg-card p-4 py-5 mb-2 rounded-xl">
          <h1 className="text-2xl text-gray-900">কাজের জন্য প্রস্তুত?</h1>
          <div className="p-1 flex justify-between items-center  rounded-2xl">
            <h1 className="text-md text-secondary">হ্যা</h1>
            <div>
              <Button className="bg-strok rounded-lg !px-3 group">
                <PenIcon className="text-secondary group-hover:text-white" />{" "}
              </Button>
            </div>
          </div>
        </div>
      )}
      {userType === "worker" && (
        <InfoCard
          title="প্রমোশন/ বুস্টিং"
          valueLabel="এই মুহূর্তে কোনো প্রমোশন বা বুস্টিং চালু নেই।"
          recordLabel="প্রমোশন রেকর্ড"
          buttonText="বুস্ট করুন"
          buttonVariant="secondary"
        />
      )}
      {userType === "client" && (
        <>
          <InfoCard
            title="ক্রেডিট"
            recordLabel="ক্রেডিট রেকর্ড"
            value={0}
            valueLabel="ক্রেডিট অবশিষ্ট"
            buttonText="কিনুন"
            className="my-2"
            address="credit-balance-history"
            onButtonClick={() =>
              router.push(`/home/creditsCheckoutPayment/${profile?.id}`)
            }
          />
          <InfoCard
            title="রেফারেল"
            recordLabel="রেফারেল রেকর্ড"
            value={50}
            valueLabel="রেফারেল অবশিষ্ট"
            buttonText="রেফার"
            className="my-2"
            address="refarrel-history"
            onButtonClick={() =>
              router.push(`/home/creditsCheckoutPayment/${profile?.id}`)
            }
          />
          <InfoCard
            title="আনলক কনটাক্ট"
            recordLabel="আনলক রেকর্ড"
            value={11}
            valueLabel="রেফারেল অবশিষ্ট"
            buttonText="কিনুন"
            buttonDisabled={true}
            className="my-2"
            address="unlock-history"
            onButtonClick={() =>
              router.push(`/home/creditsCheckoutPayment/${profile?.id}`)
            }
          />
        </>
      )}
      {userType === "worker" && (
        <ProfileBlockContract profile={profile} userType={userType} />
      )}
      {userType === "worker" && <ProfileMessengerUI />}
    </div>
  );
};

export default ProfileBlock;
