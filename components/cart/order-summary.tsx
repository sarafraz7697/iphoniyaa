import { formatNumber, formatToman } from "@/lib/format";

export function OrderSummary({
  items,
  subtotal,
  shipping,
  savings = 0,
  children,
}: {
  items: Array<{ id: string; title: string; quantity: number; total: number }>;
  subtotal: number;
  shipping: number;
  savings?: number;
  children?: React.ReactNode;
}) {
  return (
    <aside className="space-y-3 rounded-lg border border-line bg-surface p-4 text-sm lg:sticky lg:top-36">
      <h2 className="text-base font-extrabold">خلاصه سفارش</h2>
      <ul className="max-h-56 space-y-2 overflow-y-auto border-b border-line pb-3">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-3">
            <span className="min-w-0">
              {item.title}
              <span className="text-muted"> × {formatNumber(item.quantity)}</span>
            </span>
            <span className="shrink-0">{formatNumber(item.total)}</span>
          </li>
        ))}
      </ul>
      <dl className="space-y-2">
        <div className="flex justify-between">
          <dt className="text-muted">جمع کالاها</dt>
          <dd>{formatToman(subtotal)}</dd>
        </div>
        {savings > 0 && (
          <div className="flex justify-between text-success">
            <dt>سود شما از تخفیف</dt>
            <dd>{formatToman(savings)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-muted">هزینه ارسال (برآورد)</dt>
          <dd>{shipping === 0 ? "رایگان" : formatToman(shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-base font-extrabold text-ink">
          <dt>مبلغ قابل پرداخت</dt>
          <dd>{formatToman(subtotal + shipping)}</dd>
        </div>
      </dl>
      {children}
    </aside>
  );
}
