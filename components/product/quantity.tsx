"use client";

import { Icon } from "@/components/ui/icon";
import { formatNumber } from "@/lib/format";

export function QuantityStepper({
  value,
  min = 1,
  max,
  onChange,
  label,
}: {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
}) {
  const button = "grid size-10 place-items-center disabled:opacity-30";
  return (
    <div
      role="group"
      aria-label={`تعداد ${label}`}
      className="inline-flex items-center rounded-md border border-line bg-surface text-ink"
    >
      <button
        type="button"
        aria-label="افزایش تعداد"
        className={button}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Icon name="plus" className="size-4" />
      </button>
      <output className="min-w-8 text-center font-bold">{formatNumber(value)}</output>
      <button
        type="button"
        aria-label="کاهش تعداد"
        className={button}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        <Icon name="minus" className="size-4" />
      </button>
    </div>
  );
}
