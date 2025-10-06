// CreditsCheckoutPayment.tsx
"use client";
import React from "react";
import BuyCreditsInterface from "../shared/payment/BuyCreditsInterface";
import { UserData } from "@/types/profile";

interface CreditsCheckoutPaymentProps {
  userData: UserData;
}

const CreditsCheckoutPayment: React.FC<CreditsCheckoutPaymentProps> = ({
  userData,
}) => {
  return <BuyCreditsInterface userData={userData} />;
};

export default CreditsCheckoutPayment;
