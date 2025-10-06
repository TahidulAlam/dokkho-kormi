 
"use client"
import { useState, useCallback } from 'react';
import { 
    PAYMENT_OPTIONS,
  type CreditPackage, 
  type PaymentFormData, 
  type PaymentMethod, 
  type PaymentOption 
} from '../types/payment';
import { CREDIT_PACKAGES, PAYMENT_METHODS } from '../constants/payment';
import { validatePromoCode } from '../utils/calculations';

interface UsePaymentReturn {
  // State
  availableCredit: number;
  selectedPackage: CreditPackage;
  promoCode: string;
  appliedVoucher: string | null;
  discount: number;
  selectedPaymentMethod: PaymentMethod;
  selectedPaymentOption: PaymentOption;
  savePaymentMethod: boolean;
  formData: PaymentFormData;
  
  // Setters
  setSelectedPackage: (pkg: CreditPackage) => void;
  setPromoCode: (code: string) => void;
  setSelectedPaymentMethod: (method: PaymentMethod) => void;
  setSelectedPaymentOption: (option: PaymentOption) => void;
  setSavePaymentMethod: (save: boolean) => void;
  setFormData: React.Dispatch<React.SetStateAction<PaymentFormData>>;
  
  // Handlers
  handleApplyPromo: () => void;
  handleMakePayment: () => void;
  handleConfirmPayment: () => void;
}

export const usePayment = (): UsePaymentReturn => {
  const [availableCredit] = useState<number>(20);
  const [selectedPackage, setSelectedPackage] = useState<CreditPackage>(CREDIT_PACKAGES[0]);
  const [promoCode, setPromoCode] = useState<string>('');
  const [appliedVoucher, setAppliedVoucher] = useState<string | null>('eid2025');
  const [discount, setDiscount] = useState<number>(10);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>(PAYMENT_METHODS.CARD);
  const [selectedPaymentOption, setSelectedPaymentOption] = useState<PaymentOption>(PAYMENT_OPTIONS.VISA);
  const [savePaymentMethod, setSavePaymentMethod] = useState<boolean>(false);
  const [formData, setFormData] = useState<PaymentFormData>({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvc: ''
  });

  const handleApplyPromo = useCallback((): void => {
    const promoData = validatePromoCode(promoCode);
    if (promoData) {
      setAppliedVoucher(promoCode);
      setDiscount(promoData.discount);
      setPromoCode('');
    } else {
      alert('Invalid promo code');
    }
  }, [promoCode]);

  const handleMakePayment = useCallback((): void => {
    console.log('Processing payment...', { selectedPackage, appliedVoucher, discount });
    // API call would go here
  }, [selectedPackage, appliedVoucher, discount]);

  const handleConfirmPayment = useCallback((): void => {
    console.log('Confirming payment...', { 
      formData, 
      selectedPaymentMethod, 
      selectedPaymentOption,
      savePaymentMethod 
    });
    // API call would go here
  }, [formData, selectedPaymentMethod, selectedPaymentOption, savePaymentMethod]);

  return {
    // State
    availableCredit,
    selectedPackage,
    promoCode,
    appliedVoucher,
    discount,
    selectedPaymentMethod,
    selectedPaymentOption,
    savePaymentMethod,
    formData,
    
    // Setters
    setSelectedPackage,
    setPromoCode,
    setSelectedPaymentMethod,
    setSelectedPaymentOption,
    setSavePaymentMethod,
    setFormData,
    
    // Handlers
    handleApplyPromo,
    handleMakePayment,
    handleConfirmPayment
  };
};