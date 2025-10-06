import React, { useCallback } from "react";
import PaymentOptionCard from "./PaymentOptionCard";
import {
  PAYMENT_OPTIONS,
  PaymentFormData,
  PaymentMethod,
  PaymentOption,
} from "@/types/payment";
import RadioButton from "../ui/radioButton/RadioButton";
import { PAYMENT_METHODS } from "@/constants/payment";
import InputField from "../ui/inputField/InputField";
import Button from "../ui/button/Button";

interface PaymentFormProps {
  selectedPaymentMethod: PaymentMethod;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  selectedPaymentOption: PaymentOption;
  onPaymentOptionChange: (option: PaymentOption) => void;
  formData: PaymentFormData;
  onFormDataChange: React.Dispatch<React.SetStateAction<PaymentFormData>>;
  savePaymentMethod: boolean;
  onSavePaymentMethodChange: (save: boolean) => void;
  onConfirmPayment: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = React.memo(
  ({
    selectedPaymentMethod,
    onPaymentMethodChange,
    selectedPaymentOption,
    onPaymentOptionChange,
    formData,
    onFormDataChange,
    savePaymentMethod,
    onSavePaymentMethodChange,
    onConfirmPayment,
  }) => {
    const handleInputChange = useCallback(
      (field: keyof PaymentFormData, value: string): void => {
        onFormDataChange((prev) => ({ ...prev, [field]: value }));
      },
      [onFormDataChange]
    );

    const handlePaymentMethodChange = (
      event: React.ChangeEvent<HTMLInputElement>
    ): void => {
      onPaymentMethodChange(event.target.value as PaymentMethod);
    };

    const handleSavePaymentMethodChange = (
      event: React.ChangeEvent<HTMLInputElement>
    ): void => {
      onSavePaymentMethodChange(event.target.checked);
    };

    return (
      <div className="flex-1 p-6 bg-white  rounded-xl border border-strok">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Choose a payment method
        </h2>

        {/* Payment Method Selection */}
        <div className="flex gap-6 mb-6">
          <RadioButton
            name="paymentMethod"
            value={PAYMENT_METHODS.CARD}
            checked={selectedPaymentMethod === PAYMENT_METHODS.CARD}
            onChange={handlePaymentMethodChange}
          >
            Card
          </RadioButton>
          <RadioButton
            name="paymentMethod"
            value={PAYMENT_METHODS.ONLINE}
            checked={selectedPaymentMethod === PAYMENT_METHODS.ONLINE}
            onChange={handlePaymentMethodChange}
          >
            Online payment
          </RadioButton>
        </div>

        {/* Payment Option Cards */}
        <div className="flex gap-4 mb-8">
          {(Object.values(PAYMENT_OPTIONS) as PaymentOption[]).map((option) => (
            <PaymentOptionCard
              key={option}
              option={option}
              isSelected={selectedPaymentOption === option}
              onSelect={onPaymentOptionChange}
            />
          ))}
        </div>

        {/* Card Form */}
        <div className="space-y-6 max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Card Name"
              placeholder="Enter your card name"
              value={formData.cardName}
              onChange={(e) => handleInputChange("cardName", e.target.value)}
              required
            />
            <InputField
              label="Card number"
              placeholder="1234 1234 1234 1234"
              value={formData.cardNumber}
              onChange={(e) => handleInputChange("cardNumber", e.target.value)}
              rightIcon={
                <div className="text-blue-600 font-bold text-sm">VISA</div>
              }
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Expiration Date"
              placeholder="MM/YY"
              value={formData.expiryDate}
              onChange={(e) => handleInputChange("expiryDate", e.target.value)}
              required
            />
            <InputField
              label="CVC"
              placeholder="***"
              type="password"
              value={formData.cvc}
              onChange={(e) => handleInputChange("cvc", e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={savePaymentMethod}
                onChange={handleSavePaymentMethodChange}
                className="sr-only peer"
              />
              <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex items-center justify-center peer-checked:bg-green-600 peer-checked:border-green-600">
                {savePaymentMethod && (
                  <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                )}
              </div>
              <span className="text-sm text-gray-600 select-none mx-2">
                Save this payment method
              </span>
            </label>
            <div>
              <Button
                size="lg"
                onClick={onConfirmPayment}
                className="md:ml-auto"
              >
                Confirm Payment
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

PaymentForm.displayName = "PaymentForm";

export default PaymentForm;
