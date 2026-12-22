import { toEnglishDigits } from "@/lib/format";

export function normalizeMobile(value: string): string {
  return toEnglishDigits(value).replace(/[\s-]/g, "");
}

export function validateMobile(value: string): string | undefined {
  if (!value.trim()) return "شماره موبایل را وارد کنید.";
  if (!/^09\d{9}$/.test(normalizeMobile(value))) {
    return "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.";
  }
}

export function validatePostalCode(value: string): string | undefined {
  if (!/^\d{10}$/.test(toEnglishDigits(value).replace(/[\s-]/g, ""))) {
    return "کد پستی باید ۱۰ رقم باشد.";
  }
}

export function validateRequired(value: string, label: string, min = 2): string | undefined {
  if (value.trim().length < min) return `${label} را کامل وارد کنید.`;
}
