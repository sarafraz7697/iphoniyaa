import { AuthShell } from "@/components/auth/auth-shell";
import { MobileForm } from "@/components/auth/mobile-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ثبت‌نام",
  description: "ساخت حساب کاربری در آیفونیا.",
  path: "/register",
  index: false,
});

export default function RegisterPage() {
  return (
    <AuthShell title="ثبت‌نام" description="ثبت‌نام اختیاری است و برای خرید لازم نیست.">
      <MobileForm register />
    </AuthShell>
  );
}
