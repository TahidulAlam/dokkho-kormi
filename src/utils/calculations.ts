import type { OrderCalculation, PromoCodeData } from '../types/payment';

export const calculateOrderTotal = (
  subtotal: number, 
  taxRate: number = 0, 
  discount: number = 0
): OrderCalculation => {
  const tax = subtotal * taxRate;
  return {
    subtotal,
    tax: parseFloat(tax.toFixed(2)),
    discount,
    total: subtotal + tax - discount
  };
};

export const formatCurrency = (amount: number, currency: string = '৳'): string => {
  return `${currency}${amount}`;
};

export const validatePromoCode = (code: string): PromoCodeData | null => {
  const validCodes: Record<string, PromoCodeData> = {
    'eid2025': { discount: 10, type: 'fixed' },
    'newuser': { discount: 15, type: 'percentage' },
    'save20': { discount: 20, type: 'fixed' }
  };
  
  return validCodes[code.toLowerCase()] || null;
};

export const formatCardNumber = (value: string): string => {
  // Remove all non-digit characters
  const digitsOnly = value.replace(/\D/g, '');
  
  // Add spaces every 4 digits
  return digitsOnly.replace(/(\d{4})(?=\d)/g, '$1 ');
};

export const formatExpiryDate = (value: string): string => {
  // Remove all non-digit characters
  const digitsOnly = value.replace(/\D/g, '');
  
  // Add slash after 2 digits
  if (digitsOnly.length >= 2) {
    return `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2, 4)}`;
  }
  
  return digitsOnly;
};