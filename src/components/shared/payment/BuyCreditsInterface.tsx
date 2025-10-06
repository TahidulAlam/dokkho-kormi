// BuyCreditsInterface.tsx
"use client";
import { usePayment } from "@/hooks/usePayment";
import React from "react";
import OrderSummary from "./OrderSummary";
import PaymentForm from "./PaymentForm";
import { UserData } from "@/types/profile";
import Container from "../container/Container";

interface BuyCreditsInterfaceProps {
  userData: UserData;
}

const BuyCreditsInterface: React.FC<BuyCreditsInterfaceProps> = ({
  userData,
}) => {
  const { profile } = userData;
  const userId = profile?.id;

  const {
    availableCredit,
    selectedPackage,
    promoCode,
    appliedVoucher,
    discount,
    selectedPaymentMethod,
    selectedPaymentOption,
    savePaymentMethod,
    formData,
    setSelectedPackage,
    setPromoCode,
    setSelectedPaymentMethod,
    setSelectedPaymentOption,
    setSavePaymentMethod,
    setFormData,
    handleApplyPromo,
    handleMakePayment,
    handleConfirmPayment,
  } = usePayment();

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <h1 className="hidden">{userId}</h1>
      <Container className="flex lg:flex-row flex-col mt-14 gap-4">
        <OrderSummary
          availableCredit={availableCredit}
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
          promoCode={promoCode}
          onPromoCodeChange={setPromoCode}
          onApplyPromo={handleApplyPromo}
          appliedVoucher={appliedVoucher}
          discount={discount}
          onMakePayment={handleMakePayment}
        />
        <PaymentForm
          selectedPaymentMethod={selectedPaymentMethod}
          onPaymentMethodChange={setSelectedPaymentMethod}
          selectedPaymentOption={selectedPaymentOption}
          onPaymentOptionChange={setSelectedPaymentOption}
          formData={formData}
          onFormDataChange={setFormData}
          savePaymentMethod={savePaymentMethod}
          onSavePaymentMethodChange={setSavePaymentMethod}
          onConfirmPayment={handleConfirmPayment}
        />
      </Container>
    </div>
  );
};

export default BuyCreditsInterface;
