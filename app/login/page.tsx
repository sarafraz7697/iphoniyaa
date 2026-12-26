import { AuthShell } from "@/components/auth/auth-shell";
import { MobileForm } from "@/components/auth/mobile-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ورود",
  description: "ورود به حساب کاربری آیفونیا.",
  path: "/login",
  index: false,
});

export default function LoginPage() {
  return (
    <AuthShell title="ورود" description="با شماره موبایل وارد شوید.">
      <MobileForm />
    </AuthShell>
  );
}
