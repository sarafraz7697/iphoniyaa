import Link from "next/link";
import { CartLink } from "@/components/layout/cart-link";
import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SearchBox } from "@/components/layout/search-box";
import { Icon } from "@/components/ui/icon";
import { categories } from "@/data/categories";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface">
      <div className="shell flex flex-wrap items-center gap-x-3 gap-y-2 py-3 md:flex-nowrap md:gap-x-6">
        <MobileMenu />
        <Logo />
        <div className="order-last w-full md:order-none md:max-w-xl md:flex-1">
          <SearchBox />
        </div>
        <div className="ms-auto flex items-center gap-2">
          <Link
            href="/account"
            aria-label="حساب کاربری"
            className="grid size-11 place-items-center rounded-md text-ink hover:bg-canvas"
          >
            <Icon name="user" />
          </Link>
          <CartLink />
        </div>
      </div>
      <nav aria-label="دسته‌بندی‌ها" className="hidden border-t border-line lg:block">
        <ul className="shell flex gap-7 text-sm">
          {[
            { href: "/products", label: "همه محصولات" },
            ...categories.map(({ slug, name }) => ({ href: `/category/${slug}`, label: name })),
            { href: "/blog", label: "مجله" },
          ].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block py-2.5 text-muted hover:text-brand">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
