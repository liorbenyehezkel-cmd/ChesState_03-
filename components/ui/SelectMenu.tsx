"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export type SelectMenuOption = {
  value: string;
  label: string;
};

/*
 * Colour choices avoid the `text-cream`, `border-cream` and `bg-cream/`
 * class names on purpose: the entrepreneur pages rewrite those with
 * !important overrides (see globals.css), which would make an open list
 * unreadable there.
 */
const panelClass =
  "border border-border bg-card shadow-[0_1px_2px_rgba(11,29,51,0.05),0_22px_44px_-20px_rgba(11,29,51,0.32)]";

export function SelectMenu({
  id,
  value,
  options,
  onChange,
  disabled = false,
  ariaLabel,
  labelledBy,
  align = "stretch",
  triggerClassName,
  renderTrigger,
  className,
}: {
  /** Id of the trigger button, so a <label htmlFor> can point at it. */
  id?: string;
  value: string;
  options: readonly SelectMenuOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  ariaLabel?: string;
  /** Id of a visible label. The current value is read out after it. */
  labelledBy?: string;
  /** "stretch" matches the trigger width, "end" hangs from its end edge. */
  align?: "stretch" | "end";
  triggerClassName?: string;
  renderTrigger: (selected: SelectMenuOption | undefined, open: boolean) => ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const autoId = useId();
  const buttonId = id ?? `${autoId}button`;
  const listId = `${autoId}list`;

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;

  const close = useCallback((refocus: boolean) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  }, []);

  const openAt = (index: number) => {
    if (disabled || options.length === 0) return;
    setActive(index);
    setOpen(true);
  };

  const commit = (index: number) => {
    const option = options[index];
    if (option && option.value !== value) onChange(option.value);
    close(true);
  };

  useEffect(() => {
    if (open) listRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open || active < 0) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, close]);

  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  /** Type a letter or two to jump, like a native select. */
  function matchTyped(key: string, from: number) {
    const now = Date.now();
    const state = typed.current;
    state.text = now - state.at > 700 ? key : state.text + key;
    state.at = now;
    const query = state.text.toLocaleLowerCase();
    const start = state.text.length === 1 ? from + 1 : Math.max(from, 0);
    for (let step = 0; step < options.length; step += 1) {
      const index = (start + step) % options.length;
      if (options[index].label.toLocaleLowerCase().startsWith(query)) return index;
    }
    return -1;
  }

  function onButtonKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openAt(selectedIndex >= 0 ? selectedIndex : 0);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openAt(selectedIndex >= 0 ? selectedIndex : options.length - 1);
    }
  }

  function onListKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const last = options.length - 1;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActive((index) => Math.min(index + 1, last));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActive((index) => Math.max(index - 1, 0));
        break;
      case "Home":
        event.preventDefault();
        setActive(0);
        break;
      case "End":
        event.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (active >= 0) commit(active);
        break;
      case "Escape":
        event.preventDefault();
        close(true);
        break;
      case "Tab":
        // Hand focus back to the trigger without cancelling the key, so the
        // browser then moves on to the next (or previous) field as usual.
        close(true);
        break;
      default:
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          const index = matchTyped(event.key, active);
          if (index >= 0) setActive(index);
        }
    }
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        id={buttonId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={labelledBy ? undefined : ariaLabel}
        aria-labelledby={labelledBy ? `${labelledBy} ${buttonId}` : undefined}
        onClick={() =>
          open ? close(true) : openAt(selectedIndex >= 0 ? selectedIndex : 0)
        }
        onKeyDown={onButtonKeyDown}
        className={triggerClassName}
      >
        {renderTrigger(selected, open)}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute top-full z-50 mt-2 overflow-hidden rounded-2xl",
              align === "end"
                ? "end-0 w-max min-w-[11rem] origin-top-right rtl:origin-top-left"
                : "inset-x-0 origin-top",
              panelClass,
            )}
          >
            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              tabIndex={-1}
              aria-label={ariaLabel}
              aria-labelledby={labelledBy}
              aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
              onKeyDown={onListKeyDown}
              className="max-h-72 overflow-y-auto overscroll-contain p-1.5 outline-none focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
            >
              {options.map((option, index) => {
                const isSelected = index === selectedIndex;
                // An empty value is the "Select a ..." prompt, never a choice to mark.
                const showMark = isSelected && option.value !== "";
                return (
                  <li
                    key={option.value === "" ? "__empty" : option.value}
                    id={`${listId}-${index}`}
                    data-index={index}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActive(index)}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => commit(index)}
                    className={cn(
                      "flex min-h-[42px] cursor-pointer select-none items-center gap-3 rounded-xl px-3 font-sans text-[15px] transition-colors duration-150",
                      option.value === "" ? "text-muted" : "text-navy",
                      showMark && "font-medium",
                      index === active && "bg-[#F3EFE5]",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full",
                        showMark ? "bg-mint" : "bg-transparent",
                      )}
                    />
                    <span className="min-w-0 flex-1 truncate">{option.label}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className={className}>
      <path
        d="M2.5 4.5L6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
