import {
  CreditPackage,
  PaymentMethod,
  PaymentOption,
  PaymentOptionConfig,

} from '@/types/payment';

export const PAYMENT_METHODS: Record<string, PaymentMethod> = {
  CARD: 'card',
  ONLINE: 'online',
} as const;

export const CREDIT_PACKAGES: CreditPackage[] = [
  { id: 1, credits: 100, price: 100, currency: '৳' },
  { id: 2, credits: 200, price: 190, currency: '৳' },
  { id: 3, credits: 500, price: 450, currency: '৳' },
];

// Use explicit keys matching PaymentOption union directly
export const PAYMENT_OPTION_CONFIG: Record<PaymentOption, PaymentOptionConfig> = {
  visa: {
    label: 'VISA',
    className: 'text-blue-600 font-bold text-xl',
  },
  bkash: {
    label: 'bKash',
    className: 'text-pink-600 font-bold',
  },
  nogod: {
    label: 'নগদ',
    className: 'text-red-600 font-bold',
  },
};
