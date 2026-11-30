"use client";

// A styled listbox to replace native <select>s: rounded white panel, rich
// options (thumbnail, sub-line, trailing note), keyboard and screen-reader
// support (button + aria-activedescendant), and a hidden input for forms.

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./icons";

export interface DropdownOption {
  value: string;
  label: string;
  sub?: string;
  lead?: React.ReactNode;
  trail?: React.ReactNode;
}

interface DropdownProps {
  label: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Renders a hidden input so the value posts with a form. */
  name?: string;
  /** "inline": label over a bold value (finder, calendar). "box": form field. */
  variant?: "inline" | "box";
  className?: string;
  /** Minimum panel width in px. */
  panelWidth?: number;
  align?: "start" | "end";
}

export function Dropdown({
  label,
  value,
  options,
  onChange,
  placeholder = "Select",
  disabled = false,
  name,
  variant = "inline",
  className = "",
  panelWidth = 320,
  align = "start",
}: DropdownProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;

  const show = () => {
    if (disabled || options.length === 0) return;
    setActive(Math.max(0, selectedIndex));
    setOpen(true);
  };

  const choose = (i: number) => {
    const opt = options[i];
    if (!opt) return;
    onChange(opt.value);
    setOpen(false);
  };

  // Close on outside press.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the active option in view inside the panel.
  useEffect(() => {
    if (!open || !listRef.current) return;
    const list = listRef.current;
    const el = list.querySelector<HTMLElement>(`[data-index="${active}"]`);
    if (!el) return;
    if (el.offsetTop < list.scrollTop) list.scrollTop = el.offsetTop - 8;
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight + 8;
  }, [active, open]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(last, i + 1));
        return;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        return;
      case "Home":
        e.preventDefault();
        setActive(0);
        return;
      case "End":
        e.preventDefault();
        setActive(last);
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        return;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        return;
      case "Tab":
        setOpen(false);
        return;
    }
    // Type-ahead: jump to the first option starting with what was typed.
    if (e.key.length === 1 && /\S/.test(e.key)) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 700 ? typed.current.text : "") + e.key.toLowerCase(), at: now };
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (hit >= 0) setActive(hit);
    }
  };

  const labelId = `${id}-label`;
  const listId = `${id}-list`;

  const trigger = (
    <div
      role="combobox"
      tabIndex={disabled ? -1 : 0}
      className={variant === "box" ? "lcs-field2__control lcs-dd__trigger lcs-dd__trigger--box" : "lcs-dd__trigger"}
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls={listId}
      aria-labelledby={labelId}
      aria-disabled={disabled || undefined}
      aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
      onClick={() => (open ? setOpen(false) : show())}
      onKeyDown={onKeyDown}
    >
      <span id={`${id}-value`} className={`lcs-dd__value ${selected ? "" : "lcs-dd__value--empty"}`}>
        {selected ? selected.label : placeholder}
      </span>
      <svg className="lcs-dd__chev" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );

  return (
    <div ref={rootRef} className={`lcs-dd ${variant === "box" ? "lcs-field2" : ""} ${className}`} data-open={open}>
      <span id={labelId} className={variant === "box" ? "lcs-field2__label" : "lcs-field__label"}>
        {label}
      </span>
      {trigger}
      {name && <input type="hidden" name={name} value={value} />}
      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-labelledby={labelId}
          className="lcs-dd__panel"
          data-align={align}
          data-lenis-prevent
          style={{ "--panel-w": `${panelWidth}px` } as React.CSSProperties}
        >
          {options.map((o, i) => (
            <li
              key={o.value || `empty-${i}`}
              id={`${id}-opt-${i}`}
              role="option"
              aria-selected={o.value === value}
              data-index={i}
              data-active={i === active}
              className="lcs-dd__opt"
              onPointerEnter={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              <span className="lcs-dd__lead">{o.lead}</span>
              <span className="min-w-0">
                <span className="lcs-dd__opt-label">{o.label}</span>
                {o.sub && <span className="lcs-dd__opt-sub">{o.sub}</span>}
              </span>
              <span className="lcs-dd__trail">
                {o.value === value ? <Icon name="check" className="lcs-dd__check" /> : o.trail}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
