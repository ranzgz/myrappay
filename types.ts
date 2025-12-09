export enum PaymentType {
  EWALLET = 'E-Wallet',
  BANK = 'Bank Transfer',
}

export interface PaymentMethod {
  id: string;
  name: string;
  number: string;
  type: PaymentType;
  color: string; // Tailwind color class meant for borders/glows
  iconType: 'wallet' | 'bank' | 'qr';
}