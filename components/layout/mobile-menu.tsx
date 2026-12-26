"use client";

import Link from "next/link";
import { useRef } from "react";
import { Icon } from "@/components/ui/icon";
import { categories } from "@/data/categories";

export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const links = [
    { href: "/products", label: "همه محصولات" },
    ...categories.map((category) => ({
      href: `/category/${category.slug}`,
      label: category.name,
    })),
    { href: "/blog", label: "مجله" },
    { href: "/account", label: "حساب کاربری" },
  ];

  return (
    <>
      <button
        type="button"
        aria-label="باز کردن منو"
        onClick={() => dialog.current?.showModal()}
        className="grid size-11 place-items-center rounded-md hover:bg-canvas lg:hidden"
      >
        <Icon name="menu" />
      </button>
      <dialog
        ref={dialog}
        aria-label="منوی سایت"
        className="drawer"
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target === dialog.current || target.closest("a")) dialog.current?.close();
        }}
      >
        <div className="flex h-full flex-col p-4">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-ink">دسته‌بندی‌ها</span>
            <button
              type="button"
              aria-label="بستن منو"
              onClick={() => dialog.current?.close()}
              className="grid size-10 place-items-center rounded-md hover:bg-canvas"
            >
              <Icon name="close" />
            </button>
          </div>
          <ul className="mt-3 overflow-y-auto">
            {links.map((link) => (
              <li key={link.href} className="border-b border-line">
                <Link href={link.href} className="block py-3 text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
