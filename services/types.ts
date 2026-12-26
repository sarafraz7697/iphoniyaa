import type { Order } from "@/types";

/**
 * Integration boundaries. The bundled implementations are simulations.
 * Real adapters must run on the server, because API keys must never reach the browser.
 */
export type PaymentStatus = "pending" | "success" | "failed";

export interface PaymentGateway {
  requestPayment(input: {
    orderId: string;
    amount: number;
    mobile: string;
  }): Promise<{ authority: string; redirectUrl: string }>;
  verifyPayment(input: {
    authority: string;
    amount: number;
  }): Promise<{ status: PaymentStatus; refId?: string }>;
  getStatus(authority: string): Promise<PaymentStatus>;
}

export interface SmsProvider {
  sendOtp(mobile: string): Promise<{ expiresInSeconds: number }>;
  verifyOtp(mobile: string, code: string): Promise<boolean>;
  notifyOrder(mobile: string, order: Order): Promise<void>;
  notifyPayment(mobile: string, orderId: string, status: PaymentStatus): Promise<void>;
}
