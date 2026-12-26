import { AccountView } from "@/components/auth/account-view";
import { Breadcrumbs } from "@/components/ui/misc";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "حساب کاربری",
  description: "حساب کاربری و آخرین سفارش.",
  path: "/account",
  index: false,
});

export default function AccountPage() {
  return (
    <div className="shell">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "حساب کاربری" }]} />
      <h1 className="mb-6 text-2xl font-black">حساب کاربری</h1>
      <AccountView />
    </div>
  );
}
