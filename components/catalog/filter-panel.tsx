"use client";

import { Combobox } from "@/components/ui/combobox";
import { inputClass } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import { conditionLabels, type Filters } from "@/lib/catalog";
import type { Product } from "@/types";

export type Update = (changes: Record<string, string | string[] | null>) => void;

const unique = (values: string[]) =>
  [...new Set(values)].sort((a, b) => a.localeCompare(b, "fa", { numeric: true }));

function CheckGroup({
  title,
  name,
  options,
  selected,
  update,
}: {
  title: string;
  name: string;
  options: Array<[value: string, label: string]>;
  selected: string[];
  update: Update;
}) {
  return (
    <fieldset>
      <legend className="mb-2 font-bold text-ink">{title}</legend>
      {options.map(([value, label]) => (
        <label key={value} className="flex cursor-pointer items-center gap-2 py-1">
          <input
            type="checkbox"
            className="size-4 accent-brand"
            checked={selected.includes(value)}
            onChange={(event) =>
              update({
                [name]: event.target.checked
                  ? [...selected, value]
                  : selected.filter((item) => item !== value),
              })
            }
          />
          {label}
        </label>
      ))}
    </fieldset>
  );
}

export function FilterPanel({
  scope,
  filters,
  update,
}: {
  /** Products of the current category, used to build the available options. */
  scope: Product[];
  filters: Filters;
  update: Update;
}) {
  const brands = unique(scope.map((product) => product.brand));
  const models = unique(scope.flatMap((product) => product.models));

  return (
    <div className="space-y-6 text-sm">
      <CheckGroup
        title="وضعیت کالا"
        name="condition"
        options={Object.entries(conditionLabels)}
        selected={filters.conditions}
        update={update}
      />
      <CheckGroup
        title="برند"
        name="brand"
        options={brands.map((brand) => [brand, brand])}
        selected={filters.brands}
        update={update}
      />
      {models.length > 0 && (
        <Combobox
          label="مدل گوشی سازگار"
          options={[
            { value: "", label: "همه مدل‌ها" },
            ...models.map((model) => ({ value: model, label: model })),
          ]}
          value={filters.model}
          onChange={(model) => update({ model })}
        />
      )}
      <fieldset>
        <legend className="mb-2 font-bold text-ink">قیمت (تومان)</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["min", "max"] as const).map((name) => (
            <input
              // Remounts when the URL value changes, e.g. after "clear filters".
              key={`${name}:${filters[name]}`}
              inputMode="numeric"
              aria-label={name === "min" ? "کمترین قیمت" : "بیشترین قیمت"}
              placeholder={name === "min" ? "از" : "تا"}
              defaultValue={filters[name]}
              onBlur={(event) => {
                const value = event.target.value.trim();
                if (value !== filters[name]) update({ [name]: value });
              }}
              onKeyDown={(event) => event.key === "Enter" && event.currentTarget.blur()}
              className={cn(inputClass, "text-sm")}
            />
          ))}
        </div>
      </fieldset>
      <label className="flex cursor-pointer items-center gap-2 font-bold text-ink">
        <input
          type="checkbox"
          className="size-4 accent-brand"
          checked={filters.inStock}
          onChange={(event) => update({ stock: event.target.checked ? "1" : null })}
        />
        فقط کالاهای موجود
      </label>
    </div>
  );
}
