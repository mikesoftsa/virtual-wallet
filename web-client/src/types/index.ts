import type { ElementType } from 'react';

export interface Customer {
    id: string;
    document: string;
    names: string;
    email: string;
    celular: string;
    createdAt: string;
}

export interface Wallet {
    id: string;
    customerId: string;
    balance: number;
    updatedAt: string;
}

export interface PaymentSession {
  sessionId: string;
  token: string;
  customerEmail: string;
  amount: number;
}

export interface AlertState {
    show: boolean;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
}

export type TabType = 'register' | 'charge' | 'pay' | 'balance';

export interface MenuItem {
    id: TabType;
    name: string;
    icon: ElementType;
    description: string;
}

export interface CreateCustomerRequest {
    document: string;
    names: string;
    email: string;
    celular: string;
}