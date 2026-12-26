"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, buttonClass } from "@/components/ui/button";
import { inputClass } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/misc";
import { cn } from "@/lib/cn";
import { formatPlain, toEnglishDigits, toPersianDigits } from "@/lib/format";
import { DEMO_OTP, smsProvider } from "@/services/mock";
import { useHydrated } from "@/stores/create-store";
import { saveSession, useSession } from "@/stores/session";

function useSecondsLeft(until: number) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick);
    const timer = setInterval(tick, 500);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);
  return now === 0 ? null : Math.max(0, Math.ceil((until - now) / 1000));
}

export function VerifyForm() {
  const router = useRouter();
  const hydrated = useHydrated();
  const session = useSession();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const left = useSecondsLeft(session?.codeExpiresAt ?? 0);

  if (!hydrated) return <Skeleton className="h-48" />;

  if (!session) {
    return (
      <Link href="/login" className={`${buttonClass()} w-full`}>
        ابتدا شماره موبایل را وارد کنید
      </Link>
    );
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!session) return;
    setBusy(true);
    const valid = await smsProvider.verifyOtp(session.mobile, code);
    setBusy(false);
    if (!valid) {
      setError("کد واردشده درست نیست.");
      return;
    }
    saveSession({ ...session, verified: true });
    setCode("");
    setError("");
    router.push("/account");
  }

  async function resend() {
    if (!session) return;
    setError("");
    const { expiresInSeconds } = await smsProvider.sendOtp(session.mobile);
    saveSession({ ...session, codeExpiresAt: Date.now() + expiresInSeconds * 1000 });
  }

  const clock =
    left === null
      ? ""
      : `${formatPlain(Math.floor(left / 60))}:${toPersianDigits(String(left % 60).padStart(2, "0"))}`;

  return (
    <form noValidate onSubmit={submit} className="space-y-4">
      <p className="text-center text-sm">
        کد ۵ رقمی برای <bdi className="font-bold">{toPersianDigits(session.mobile)}</bdi>
      </p>
      <input
        aria-label="کد تأیید"
        aria-invalid={error ? true : undefined}
        dir="ltr"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={5}
        value={code}
        onChange={(event) => setCode(toEnglishDigits(event.target.value).replace(/\D/g, ""))}
        className={cn(inputClass, "h-14 text-center text-2xl font-bold tracking-[0.6em]")}
      />
      {error && (
        <p role="alert" className="text-center text-xs text-danger">
          {error}
        </p>
      )}
      <p className="rounded-md bg-accent-tint px-3 py-2 text-center text-xs text-accent-strong">
        نسخه نمایشی: پیامکی ارسال نمی‌شود. کد آزمایشی {toPersianDigits(DEMO_OTP)} است.
      </p>
      <Button type="submit" size="lg" className="w-full" disabled={busy || code.length < 5}>
        {busy ? "در حال بررسی…" : "تأیید و ورود"}
      </Button>
      <div className="flex items-center justify-between text-sm">
        <Link href="/login" className="text-muted">
          تغییر شماره
        </Link>
        {left === 0 ? (
          <button type="button" onClick={resend} className="font-bold text-brand">
            ارسال دوباره کد
          </button>
        ) : (
          <span className="text-muted">ارسال دوباره تا {clock}</span>
        )}
      </div>
    </form>
  );
}
