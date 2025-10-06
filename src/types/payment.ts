// types/payment.ts

export const PAYMENT_METHODS = {
  CARD: 'card',
  ONLINE: 'online',
} as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[keyof typeof PAYMENT_METHODS];

export const PAYMENT_OPTIONS = {
  VISA: 'visa',
  BKASH: 'bkash',
  NOGOD: 'nogod',
} as const;

export type PaymentOption = (typeof PAYMENT_OPTIONS)[keyof typeof PAYMENT_OPTIONS];

export interface CreditPackage {
  id: number;
  credits: number;
  price: number;
  currency: string;
}

export interface PaymentOptionConfig {
  label: string;
  className: string;
}
export interface OrderCalculation {
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
}

export interface PromoCodeData {
  discount: number;
  type: 'fixed' | 'percentage';
}
export interface PaymentFormData {
  cardName: string;
  cardNumber: string;
  expiryDate: string;
  cvc: string;
}
