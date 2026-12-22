const numberFormatter = new Intl.NumberFormat("fa-IR");
const plainFormatter = new Intl.NumberFormat("fa-IR", { useGrouping: false });

export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

/** Digits without thousands separators, for years, codes and counters. */
export function formatPlain(value: number): string {
  return plainFormatter.format(value);
}

export function formatToman(value: number): string {
  return `${numberFormatter.format(value)} تومان`;
}

export function toPersianDigits(value: string): string {
  return value.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
}

/** Converts Persian and Arabic digits to ASCII so user input can be validated. */
export function toEnglishDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) & 0xf));
}

export function discountPercent(price: number, compareAt?: number): number {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
