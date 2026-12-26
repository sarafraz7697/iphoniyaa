import { conditionLabels } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { discountPercent, formatNumber, formatToman } from "@/lib/format";
import type { Condition, Product } from "@/types";

const conditionStyles: Record<Condition, string> = {
  new: "bg-brand-tint text-brand-strong",
  stock: "bg-accent-tint text-accent-strong",
  used: "bg-sunken text-muted",
};

export function ConditionBadge({ condition }: { condition: Condition }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-xs font-bold",
        conditionStyles[condition],
      )}
    >
      <span aria-hidden="true" className="size-1.5 rotate-45 bg-current" />
      {conditionLabels[condition]}
    </span>
  );
}

export function Price({ product, large = false }: { product: Product; large?: boolean }) {
  const percent = discountPercent(product.price, product.compareAt);
  return (
    <div className="flex flex-col">
      {percent > 0 && (
        <span className="flex items-center gap-2 text-xs text-muted">
          <s>{formatNumber(product.compareAt!)}</s>
          <span className="rounded-sm bg-accent px-1.5 font-bold text-ink">
            {formatNumber(percent)}٪
          </span>
        </span>
      )}
      <span className={cn("font-extrabold text-ink", large ? "text-2xl" : "whitespace-nowrap text-sm sm:text-base")}>
        {formatToman(product.price)}
      </span>
    </div>
  );
}
