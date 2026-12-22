import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const vazirmatn = localFont({
  src: "./fonts/vazirmatn.woff2",
  variable: "--font-vazirmatn",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "قطعه‌بان | فروشگاه قطعات موبایل نو، استوک و کارکرده",
    template: "%s | قطعه‌بان",
  },
  description:
    "خرید قطعات یدکی موبایل: نمایشگر، باتری، دوربین، برد شارژ و قاب با انتخاب مدل سازگار و وضعیت کالا.",
};

export const viewport: Viewport = {
  themeColor: "#10202b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
