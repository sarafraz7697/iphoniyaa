"use client";

import { useState } from "react";
import { ReviewCard } from "@/components/reviews/review-card";
import { Button } from "@/components/ui/button";
import { TextArea, TextField } from "@/components/ui/field";
import { StarInput, Stars } from "@/components/ui/rating";
import { formatNumber } from "@/lib/format";
import { validateRequired } from "@/lib/validation";
import type { Review } from "@/types";

export function ProductReviews({ productId, initial }: { productId: string; initial: Review[] }) {
  const [list, setList] = useState(initial);
  const [rating, setRating] = useState(0);
  const [errors, setErrors] = useState<{ author?: string; text?: string; rating?: string }>({});
  const [sent, setSent] = useState(false);
  const average = list.length
    ? list.reduce((sum, review) => sum + review.rating, 0) / list.length
    : 0;

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const author = String(data.get("author")).trim();
    const text = String(data.get("text")).trim();
    const next = {
      author: validateRequired(author, "نام"),
      text: validateRequired(text, "متن دیدگاه", 10),
      rating: rating ? undefined : "امتیاز را انتخاب کنید.",
    };
    setErrors(next);
    if (next.author || next.text || next.rating) return;
    // Kept in memory only; a review service would persist and moderate it.
    setList((current) => [
      {
        id: `local-${current.length}`,
        productId,
        author,
        rating,
        date: new Intl.DateTimeFormat("fa-IR", { dateStyle: "long" }).format(new Date()),
        text,
        isSample: false,
      },
      ...current,
    ]);
    setRating(0);
    setSent(true);
    form.reset();
  }

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-40">
      <h2 id="reviews-title" className="mb-4 text-xl font-extrabold">
        دیدگاه خریداران
      </h2>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          {list.length > 0 ? (
            <>
              <div className="flex items-center gap-3">
                <span className="text-4xl font-black text-ink">
                  {formatNumber(Math.round(average * 10) / 10)}
                </span>
                <div>
                  <Stars value={average} />
                  <p className="text-xs text-muted">
                    میانگین {formatNumber(list.length)} دیدگاه نمایش‌داده‌شده
                  </p>
                </div>
              </div>
              <ul className="space-y-6">
                {list.map((review) => (
                  <li key={review.id}>
                    <ReviewCard review={review} />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-muted">هنوز دیدگاهی برای این قطعه ثبت نشده است.</p>
          )}
        </div>
        <form
          noValidate
          onSubmit={submit}
          className="space-y-3 rounded-lg border border-line bg-surface p-4"
        >
          <h3 className="font-bold">ثبت دیدگاه</h3>
          <StarInput value={rating} onChange={setRating} />
          {errors.rating && (
            <p role="alert" className="text-xs text-danger">
              {errors.rating}
            </p>
          )}
          <TextField label="نام" name="author" error={errors.author} autoComplete="name" />
          <TextArea label="دیدگاه" name="text" error={errors.text} />
          <Button type="submit" className="w-full">
            ارسال دیدگاه
          </Button>
          {sent && (
            <p role="status" className="text-sm text-success">
              دیدگاه شما در این نسخه نمایشی فقط تا زمان ترک صفحه دیده می‌شود.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
