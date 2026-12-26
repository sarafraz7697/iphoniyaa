import { toEnglishDigits } from "@/lib/format";

/**
 * Loose key for matching what people type: ignores Arabic/Persian letter variants,
 * hamza and madda forms, spaces, half-spaces and digit style.
 */
export function searchKey(value: string): string {
  return toEnglishDigits(value)
    .replace(/ي|ئ/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[آأإ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/[\s\u200c]/g, "")
    .toLowerCase();
}
