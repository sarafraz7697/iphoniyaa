import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { categories } from "@/data/categories";
import { phoneModels } from "@/data/models";

const columns = [
  {
    title: "دسته‌بندی‌ها",
    links: categories.slice(0, 5).map(({ slug, name }) => ({
      href: `/category/${slug}`,
      label: name,
    })),
  },
  {
    title: "بر اساس مدل گوشی",
    links: phoneModels.map(({ slug, name }) => ({ href: `/model/${slug}`, label: `قطعات ${name}` })),
  },
  {
    title: "خرید و حساب",
    links: [
      { href: "/cart", label: "سبد خرید" },
      { href: "/checkout", label: "تسویه حساب" },
      { href: "/login", label: "ورود" },
      { href: "/register", label: "ثبت‌نام" },
      { href: "/blog", label: "مجله" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-ink text-sm text-white/70">
      <div className="shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1.5fr]">
        <div className="space-y-3">
          <Logo light />
          <p className="max-w-sm">
            فروشگاه قطعات یدکی موبایل؛ نو، استوک و کارکرده با وضعیت شفاف و مدل سازگار مشخص.
          </p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-3 font-bold text-white">{column.title}</h2>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="mb-3 font-bold text-white">ارتباط با ما</h2>
          <p><a href="tel:05132223433">05132223433</a></p>
          <p><a href="tel:09358203400">09358203400</a></p>
          <p className="mt-2">پاسخ‌گویی: شنبه تا پنجشنبه، ۹:۳۰ تا ۲۱:۳۰ </p>
          <p className="mt-2">مشهد، چهار طبقه، بین خیابان مدرس 6 و 8، پاساژ ایران کالا، طبقه 2-، واحد 208، مجموعه سیگنال</p>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-4 text-center text-xs">
        © ۱۴۰۵ آیفونیا. فروشگاه مستقل و بدون وابستگی به شرکت اپل. نسخه نمایشی؛ سفارش و پرداخت واقعی انجام نمی‌شود.
      </p>
    </footer>
  );
}
