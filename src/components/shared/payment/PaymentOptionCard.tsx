import { PAYMENT_OPTION_CONFIG } from "@/constants/payment";
import { PaymentOption } from "@/types/payment";
import React from "react";
// import type { PaymentOption } from '../../types/payment';
// import { PAYMENT_OPTION_CONFIG } from '../../constants/payment';

interface PaymentOptionCardProps {
  option: PaymentOption;
  isSelected: boolean;
  onSelect: (option: PaymentOption) => void;
  disabled?: boolean;
}

const PaymentOptionCard: React.FC<PaymentOptionCardProps> = React.memo(
  ({ option, isSelected, onSelect, disabled = false }) => {
    const config = PAYMENT_OPTION_CONFIG[option];

    if (!config) {
      console.warn(`Unknown payment option: ${option}`);
      return null;
    }

    const handleClick = (): void => {
      if (!disabled) {
        onSelect(option);
      }
    };

    return (
      <div
        className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
          isSelected
            ? "border-green-500 bg-green-50"
            : "border-gray-200 hover:border-gray-300"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        onClick={handleClick}
      >
        <div className={config.className}>{config.label}</div>
      </div>
    );
  }
);

PaymentOptionCard.displayName = "PaymentOptionCard";

export default PaymentOptionCard;
