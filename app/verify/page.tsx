import { AuthShell } from "@/components/auth/auth-shell";
import { VerifyForm } from "@/components/auth/verify-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "کد تأیید",
  description: "تأیید شماره موبایل.",
  path: "/verify",
  index: false,
});

export default function VerifyPage() {
  return (
    <AuthShell title="کد تأیید" description="کد ارسال‌شده را وارد کنید.">
      <VerifyForm />
    </AuthShell>
  );
}
