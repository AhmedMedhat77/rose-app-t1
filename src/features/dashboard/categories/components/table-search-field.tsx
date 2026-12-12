"use client";

import { useId, type ChangeEvent } from "react";
import { Search } from "lucide-react";

import { cn } from "@/shared/lib/utils/cn.util";
import { Input } from "@/shared/ui/input";

interface TableSearchFieldProps {
  placeholder: string;
  defaultValue: string;
  onValueChange: (value: string) => void;
  maxLength?: number;
  className?: string;
}

export function TableSearchField({
  placeholder,
  defaultValue,
  onValueChange,
  maxLength,
  className,
}: TableSearchFieldProps) {
  // Hooks
  const searchInputId = useId();

  // Functions
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onValueChange(event.target.value);
  }

  return (
    <div className={cn("relative py-4.5", className)}>
      <Search
        aria-hidden="true"
        className="text-text-muted pointer-events-none absolute start-4 top-1/2 z-10 size-4.5 -translate-y-1/2"
      />
      <label className="sr-only" htmlFor={searchInputId}>
        {placeholder}
      </label>
      <Input
        id={searchInputId}
        type="search"
        placeholder={placeholder}
        defaultValue={defaultValue}
        onChange={handleChange}
        maxLength={maxLength}
        className="h-12.5 ps-10.5"
      />
    </div>
  );
}
