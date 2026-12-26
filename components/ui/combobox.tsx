"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { searchKey } from "@/lib/text";

export type Option = { value: string; label: string };

/** A dropdown you can type in to search. Follows the ARIA combobox pattern. */
export function Combobox({
  label,
  hideLabel = false,
  options,
  value,
  onChange,
  placeholder = "انتخاب کنید",
  name,
  error,
  disabled = false,
  className,
}: {
  label: string;
  hideLabel?: boolean;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  name?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}) {
  const id = useId();
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  /** Text typed since opening; null while the selected label is shown. */
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(0);

  const selected = options.find((option) => option.value === value);
  const key = searchKey(query ?? "");
  const matches = key
    ? options
        .filter((option) => searchKey(option.label).includes(key))
        // Names that start with the typed text come first.
        .sort(
          (a, b) =>
            Number(searchKey(b.label).startsWith(key)) -
            Number(searchKey(a.label).startsWith(key)),
        )
    : options;

  useEffect(() => {
    if (!open) return;
    list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function show() {
    if (open || disabled) return;
    setOpen(true);
    setActive(Math.max(0, options.findIndex((option) => option.value === value)));
  }

  function close() {
    setOpen(false);
    setQuery(null);
  }

  function choose(option: Option) {
    close();
    if (option.value !== value) onChange(option.value);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return show();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (index + step + matches.length) % Math.max(1, matches.length));
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      if (matches[active]) choose(matches[active]);
    } else if (event.key === "Escape" && open) {
      // Keeps a surrounding drawer open.
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  }

  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "text-sm font-bold text-ink"}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={open && matches[active] ? `${id}-${active}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          autoComplete="off"
          disabled={disabled}
          placeholder={placeholder}
          value={query ?? selected?.label ?? ""}
          onChange={(event) => {
            show();
            setQuery(event.target.value);
            setActive(0);
          }}
          onClick={show}
          onFocus={(event) => event.target.select()}
          onBlur={close}
          onKeyDown={onKeyDown}
          className={cn(
            "h-11 w-full cursor-pointer rounded-md border border-line bg-surface pe-9 ps-3 text-base text-ink",
            "placeholder:text-muted focus:cursor-text focus:border-brand aria-invalid:border-danger",
            "disabled:cursor-default disabled:opacity-50",
          )}
        />
        <Icon
          name="chevron"
          className={cn(
            "pointer-events-none absolute end-3 top-3.5 size-4 text-muted transition-transform",
            open && "rotate-180",
          )}
        />
        {open && (
          <div
            // Keeps focus in the input while the list is clicked or scrolled.
            onMouseDown={(event) => event.preventDefault()}
            className="absolute inset-x-0 top-full z-30 mt-1 min-w-40 overflow-hidden rounded-md border border-line bg-surface text-sm text-text shadow-overlay"
          >
            <ul ref={list} id={`${id}-list`} role="listbox" className="max-h-56 overflow-y-auto">
              {matches.map((option, index) => (
                <li
                  key={option.value}
                  id={`${id}-${index}`}
                  role="option"
                  aria-selected={option.value === value}
                  onClick={() => choose(option)}
                  onMouseMove={() => setActive(index)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-2 px-3 py-2",
                    index === active && "bg-brand-tint",
                    option.value === value && "font-bold text-brand-strong",
                  )}
                >
                  {option.label}
                  {option.value === value && <Icon name="check" className="size-4" />}
                </li>
              ))}
            </ul>
            {matches.length === 0 && (
              <p role="status" className="px-3 py-2 text-muted">
                موردی پیدا نشد.
              </p>
            )}
          </div>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
