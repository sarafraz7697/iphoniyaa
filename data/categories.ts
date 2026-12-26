import type { Category } from "@/types";

export const categories: Category[] = [
  {
    slug: "screen",
    name: "تاچ و ال‌سی‌دی",
    description: "نمایشگر کامل، گلس و فریم با درج دقیق کیفیت پنل.",
    kind: "screen",
    subcategories: [
      { slug: "oled", name: "اولد" },
      { slug: "incell", name: "اینسل" },
    ],
  },
  {
    slug: "battery",
    name: "باتری",
    description: "باتری با ظرفیت اعلام‌شده و تاریخ تولید مشخص.",
    kind: "battery",
    subcategories: [
      { slug: "standard", name: "ظرفیت استاندارد" },
      { slug: "extended", name: "ظرفیت بالا" },
    ],
  },
  {
    slug: "camera",
    name: "دوربین",
    description: "ماژول دوربین اصلی و سلفی و شیشه لنز.",
    kind: "camera",
    subcategories: [
      { slug: "rear", name: "دوربین اصلی" },
      { slug: "front", name: "دوربین سلفی" },
    ],
  },
  {
    slug: "board",
    name: "برد و شارژ",
    description: "برد شارژ، سوکت و آی‌سی برای تعمیرات بردی.",
    kind: "board",
    subcategories: [
      { slug: "charging", name: "برد شارژ" },
      { slug: "ic", name: "آی‌سی" },
    ],
  },
  {
    slug: "cover",
    name: "قاب و درب پشت",
    description: "درب پشت، فریم میانی و قاب کامل.",
    kind: "cover",
    subcategories: [
      { slug: "back-glass", name: "درب پشت" },
      { slug: "frame", name: "فریم" },
    ],
  },
  {
    slug: "flex",
    name: "فلت و اسپیکر",
    description: "فلت پاور و ولوم، اسپیکر و بازر.",
    kind: "flex",
    subcategories: [
      { slug: "cable", name: "فلت" },
      { slug: "speaker", name: "اسپیکر" },
    ],
  },
  {
    slug: "tool",
    name: "ابزار تعمیرات",
    description: "پیچ‌گوشتی، قاب‌باز و تجهیزات میز تعمیر.",
    kind: "tool",
    subcategories: [{ slug: "hand", name: "ابزار دستی" }],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
