import type { Review } from "@/types";

/** Sample reviews for layout and interaction testing. They are not real customer feedback. */
export const reviews: Review[] = [
  {
    id: "r1",
    productId: "p01",
    author: "کاربر نمونه ۱",
    rating: 5,
    date: "۱۴ آذر ۱۴۰۵",
    text: "رنگ و روشنایی پنل خوب بود و نصب بدون فاصله انجام شد.",
    isSample: true,
  },
  {
    id: "r2",
    productId: "p01",
    author: "کاربر نمونه ۲",
    rating: 4,
    date: "۲ آذر ۱۴۰۵",
    text: "بسته‌بندی محکم بود. حساسیت لمس در گوشه‌ها هم مشکلی نداشت.",
    isSample: true,
  },
  {
    id: "r3",
    productId: "p05",
    author: "کاربر نمونه ۳",
    rating: 5,
    date: "۲۰ آبان ۱۴۰۵",
    text: "ظرفیت مطابق توضیحات بود و چسب نصب همراهش ارسال شده بود.",
    isSample: true,
  },
  {
    id: "r4",
    productId: "p12",
    author: "کاربر نمونه ۴",
    rating: 4,
    date: "۸ مهر ۱۴۰۵",
    text: "شارژ سریع کار می‌کند. کاش راهنمای نصب هم داشت.",
    isSample: true,
  },
  {
    id: "r5",
    productId: "p22",
    author: "کاربر نمونه ۵",
    rating: 5,
    date: "۲۵ شهریور ۱۴۰۵",
    text: "سرها خوش‌دست هستند و آهنربای نوک‌ها قوی است.",
    isSample: true,
  },
];
