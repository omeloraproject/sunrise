"use client";

import { SearchInput } from "./SearchInput";
import { SegmentedControl } from "./SegmentedControl";
import type { SegmentOption } from "./SegmentedControl";

type ReviewToolbarProps = {
  /** Leave out options, value and onValueChange to show only the search box. */
  options?: readonly SegmentOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
  searchLabel: string;
};

/** Filters and search above a table. */
export function ReviewToolbar({
  options,
  value,
  onValueChange,
  search,
  onSearchChange,
  searchLabel,
}: ReviewToolbarProps) {
  return (
    <div className="mb-4 flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:justify-between">
      {options ? (
        <SegmentedControl options={options} value={value} onValueChange={(next) => onValueChange?.(next)} />
      ) : null}
      <div className="w-full sm:w-64 sm:shrink-0">
        <SearchInput
          id={searchLabel}
          name={searchLabel}
          aria-label="Search"
          placeholder="Search..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
    </div>
  );
}
