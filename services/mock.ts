import { toEnglishDigits } from "@/lib/format";
import type { PaymentGateway, PaymentStatus, SmsProvider } from "@/services/types";

export const DEMO_OTP = "12345";

const delay = (ms = 900) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const transactions = new Map<string, PaymentStatus>();

export const paymentGateway: PaymentGateway = {
  async requestPayment({ orderId }) {
    await delay();
    const authority = `SIM-${orderId}`;
    transactions.set(authority, "pending");
    return { authority, redirectUrl: "/payment/result" };
  },
  async verifyPayment({ authority }) {
    await delay();
    const status = transactions.get(authority) ?? "pending";
    return { status };
  },
  async getStatus(authority) {
    return transactions.get(authority) ?? "pending";
  },
};

export const smsProvider: SmsProvider = {
  async sendOtp() {
    await delay();
    return { expiresInSeconds: 120 };
  },
  async verifyOtp(_mobile, code) {
    await delay();
    return toEnglishDigits(code) === DEMO_OTP;
  },
  async notifyOrder() {},
  async notifyPayment() {},
};
