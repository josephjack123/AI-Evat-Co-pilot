import { VATCalculation } from '../types';

const VAT_RATE = 0.15; // 15% VAT rate in Ghana

export const calculateVAT = (amount: number): VATCalculation => {
  if (amount <= 0) {
    throw new Error('Amount must be greater than 0');
  }

  const vatAmount = amount * VAT_RATE;
  const total = amount + vatAmount;

  return {
    amount,
    vatAmount: Math.round(vatAmount * 100) / 100, // Round to 2 decimal places
    total: Math.round(total * 100) / 100,
  };
};

export const calculateVATFromTotal = (total: number): VATCalculation => {
  if (total <= 0) {
    throw new Error('Total must be greater than 0');
  }

  const amount = total / (1 + VAT_RATE);
  const vatAmount = total - amount;

  return {
    amount: Math.round(amount * 100) / 100,
    vatAmount: Math.round(vatAmount * 100) / 100,
    total,
  };
};

export const formatCurrency = (amount: number): string => {
  return `GHS ${amount.toFixed(2)}`;
};

export const validateAmount = (amount: string): boolean => {
  const numAmount = parseFloat(amount);
  return !isNaN(numAmount) && numAmount > 0;
};