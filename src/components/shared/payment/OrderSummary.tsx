import { CREDIT_PACKAGES } from "@/constants/payment";
import { CreditPackage } from "@/types/payment";
import { calculateOrderTotal, formatCurrency } from "@/utils/calculations";
import React from "react";
import InputField from "../ui/inputField/InputField";
import Button from "../ui/button/Button";

interface OrderSummaryProps {
  availableCredit: number;
  selectedPackage: CreditPackage;
  onPackageChange: (pkg: CreditPackage) => void;
  promoCode: string;
  onPromoCodeChange: (code: string) => void;
  onApplyPromo: () => void;
  appliedVoucher: string | null;
  discount: number;
  taxRate?: number;
  onMakePayment: () => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = React.memo(
  ({
    availableCredit,
    selectedPackage,
    onPackageChange,
    promoCode,
    onPromoCodeChange,
    onApplyPromo,
    appliedVoucher,
    discount,
    taxRate = 0,
    onMakePayment,
  }) => {
    const { subtotal, tax, total } = calculateOrderTotal(
      selectedPackage?.price || 0,
      taxRate,
      discount
    );

    const handlePackageChange = (
      event: React.ChangeEvent<HTMLSelectElement>
    ): void => {
      const pkg = CREDIT_PACKAGES.find(
        (p) => p.id === parseInt(event.target.value)
      );
      if (pkg) {
        onPackageChange(pkg);
      }
    };

    const handlePromoCodeChange = (
      event: React.ChangeEvent<HTMLInputElement>
    ): void => {
      onPromoCodeChange(event.target.value);
    };

    return (
      <div className="lg:w-[413px] w-full bg-white p-6 rounded-xl border border-strok">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Buy Credits
        </h2>

        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Your Available Credit</span>
            <span className="font-semibold text-gray-900">
              {availableCredit}
            </span>
          </div>

          <div>
            <label className="block text-gray-600 mb-2">
              Select amount to buy
            </label>
            <div className="relative">
              <select
                value={selectedPackage?.id || ""}
                onChange={handlePackageChange}
                className="w-full p-3 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent focus:outline-none placeholder:text-gray-800 text-gray-700"
              >
                {CREDIT_PACKAGES.map((pkg) => (
                  <option className="text-black" key={pkg.id} value={pkg.id}>
                    {pkg.credits} Credit: {pkg.price}TK
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-900">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">
                Tax ({(taxRate * 100).toFixed(0)}%)
              </span>
              <span className="text-gray-900">{formatCurrency(tax)}</span>
            </div>
          </div>

          <div>
            <label className="block text-gray-600 mb-2">
              Use voucher/ Promo code
            </label>
            <div className="flex gap-2 relative">
              <InputField
                placeholder="Enter promo code"
                value={promoCode}
                onChange={handlePromoCodeChange}
                className="flex-1 focus:outline-none text-black "
              />
              <div className="absolute right-2 top-0 bottom-0  w-[80px] flex items-center justify-center">
                <Button variant="outline" size="sm" onClick={onApplyPromo}>
                  Use
                </Button>
              </div>
            </div>
          </div>

          {appliedVoucher && (
            <div className="text-sm bg-green-50 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-gray-600">Voucher used:</div>
                  <div className="text-green-600 font-medium">
                    #{appliedVoucher}
                  </div>
                </div>
                <div className="text-red-600 font-medium">
                  -{formatCurrency(discount)}
                </div>
              </div>
            </div>
          )}

          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between font-semibold text-lg">
              <span className="text-gray-900">Total</span>
              <span className="text-gray-900">{formatCurrency(total)}</span>
            </div>
          </div>

          <Button className="w-full" size="lg" onClick={onMakePayment}>
            Make Payment
          </Button>
        </div>
      </div>
    );
  }
);

OrderSummary.displayName = "OrderSummary";

export default OrderSummary;
