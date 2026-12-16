"use client";

import * as React from "react";
import type { FieldControlProps } from "./layout";

export type LookupOption = { id: string; label: string; detail?: string | null };

export interface LookupProps extends FieldControlProps {
  value: string;
  options: LookupOption[];
  /** The person typed. Anything picked before no longer counts. */
  onType: (text: string) => void;
  onPick: (option: LookupOption) => void;
  /** Grey line under the box, such as "No schools match." Also read aloud. */
  status?: string;
  placeholder?: string;
}

/** Text box with suggestions. Arrow keys move, Enter picks, Escape closes. The app supplies the options. */
export function Lookup({ value, options, onType, onPick, status, ...input }: LookupProps) {
  const listId = `${input.id}-list`;
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const showing = open && options.length > 0;
  const current = showing && active < options.length ? active : -1;

  const pick = (option: LookupOption) => {
    onPick(option);
    setOpen(false);
    setActive(-1);
  };

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!options.length) return;
      e.preventDefault();
      setOpen(true);
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive(current < 0 ? (step > 0 ? 0 : options.length - 1) : (current + step + options.length) % options.length);
    } else if (e.key === "Enter" && current >= 0) {
      e.preventDefault();
      pick(options[current]);
    } else if (e.key === "Escape" && showing) {
      e.preventDefault();
      setOpen(false);
      setActive(-1);
    }
  }

  return (
    <div className="srf-lookup">
      <input
        {...input}
        role="combobox"
        aria-expanded={showing}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={current >= 0 ? `${listId}-${current}` : undefined}
        autoComplete="off"
        value={value}
        onChange={(e) => { onType(e.target.value); setOpen(true); setActive(-1); }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onBlur={() => { setOpen(false); setActive(-1); }}
        onKeyDown={onKeyDown}
      />
      <ul className="srf-options" role="listbox" id={listId} aria-label="Suggestions" hidden={!showing}>
        {options.map((option, i) => (
          <li
            key={option.id}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={i === current}
            ref={(el) => { if (el && i === current) el.scrollIntoView({ block: "nearest" }); }}
            // Keep focus in the box so blur doesn't close the list before the click lands.
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => pick(option)}
          >
            {option.label}
            {option.detail && <span className="srf-detail">{option.detail}</span>}
          </li>
        ))}
      </ul>
      <p className="srf-caption" role="status">{status}</p>
    </div>
  );
}
