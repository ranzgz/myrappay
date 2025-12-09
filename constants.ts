import { PaymentMethod, PaymentType } from './types';

export const APP_NAME = "RAFXZ PAYMENT";

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'dana',
    name: 'DANA',
    number: '0856-3851-464',
    type: PaymentType.EWALLET,
    color: 'cyan',
    iconType: 'wallet'
  },
  {
    id: 'gopay',
    name: 'GOPAY',
    number: '0856-3851-464',
    type: PaymentType.EWALLET,
    color: 'green',
    iconType: 'wallet'
  },
  {
    id: 'ovo',
    name: 'OVO',
    number: '0856-3851-464',
    type: PaymentType.EWALLET,
    color: 'purple',
    iconType: 'wallet'
  },
  {
    id: 'seabank',
    name: 'SEABANK',
    number: '-',
    type: PaymentType.BANK,
    color: 'orange',
    iconType: 'bank'
  }
];