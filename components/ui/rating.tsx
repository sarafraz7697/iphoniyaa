"use client";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

const stars = [1, 2, 3, 4, 5];

export function Stars({ value, className = "size-4" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex" role="img" aria-label={`امتیاز ${formatNumber(value)} از ۵`}>
      {stars.map((star) => (
        <Icon
          key={star}
          name="star"
          className={cn(
            className,
            star <= Math.round(value) ? "fill-accent text-accent" : "text-line",
          )}
        />
      ))}
    </span>
  );
}

export function StarInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-bold text-ink">امتیاز شما</legend>
      <div className="flex">
        {stars.map((star) => (
          <label key={star} className="cursor-pointer p-1 has-focus-visible:outline-2">
            <input
              type="radio"
              name="rating"
              value={star}
              checked={value === star}
              onChange={() => onChange(star)}
              className="sr-only"
            />
            <span className="sr-only">{`${formatNumber(star)} ستاره`}</span>
            <Icon
              name="star"
              className={cn("size-7", star <= value ? "fill-accent text-accent" : "text-muted")}
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
