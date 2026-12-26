"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { normalizeMobile, validateMobile, validateRequired } from "@/lib/validation";
import { smsProvider } from "@/services/mock";
import { saveSession } from "@/stores/session";

export function MobileForm({ register = false }: { register?: boolean }) {
  const router = useRouter();
  const [errors, setErrors] = useState<{ name?: string; mobile?: string }>({});
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const mobile = String(data.get("mobile"));
    const next = {
      name: register ? validateRequired(name, "نام و نام خانوادگی", 3) : undefined,
      mobile: validateMobile(mobile),
    };
    setErrors(next);
    if (next.name || next.mobile) return;
    setBusy(true);
    const number = normalizeMobile(mobile);
    const { expiresInSeconds } = await smsProvider.sendOtp(number);
    saveSession({
      mobile: number,
      name,
      verified: false,
      codeExpiresAt: Date.now() + expiresInSeconds * 1000,
    });
    router.push("/verify");
    setBusy(false);
  }

  return (
    <>
      <form noValidate onSubmit={submit} className="space-y-4">
        {register && (
          <TextField label="نام و نام خانوادگی" name="name" autoComplete="name" error={errors.name} />
        )}
        <TextField
          label="شماره موبایل"
          name="mobile"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="۰۹۱۲۰۰۰۰۰۰۰"
          error={errors.mobile}
        />
        <Button type="submit" size="lg" className="w-full" disabled={busy}>
          {busy ? "در حال ارسال کد…" : "دریافت کد تأیید"}
        </Button>
      </form>
      <p className="text-center text-sm text-muted">
        {register ? "حساب دارید؟ " : "حساب ندارید؟ "}
        <Link href={register ? "/login" : "/register"} className="font-bold text-brand">
          {register ? "ورود" : "ثبت‌نام"}
        </Link>
      </p>
      <p className="border-t border-line pt-4 text-center text-sm">
        <Link href="/products" className="text-muted hover:text-brand">
          ادامه خرید بدون ثبت‌نام
        </Link>
      </p>
    </>
  );
}
