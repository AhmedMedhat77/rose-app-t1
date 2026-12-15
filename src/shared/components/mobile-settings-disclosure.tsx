"use client";

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { cn } from "cn";

interface MobileSettingsDisclosureProps {
  label: string;
  icon: LucideIcon;
  children: ReactNode;
}

export function MobileSettingsDisclosure({
  label,
  icon: Icon,
  children,
}: MobileSettingsDisclosureProps) {
  // State
  const [isOpen, setIsOpen] = useState(false);

  // Ref
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Functions
  function closePanel() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      closePanel();
    }
  }

  function handleToggle() {
    setIsOpen((open) => !open);
  }

  return (
    <div onKeyDown={handleKeyDown} className="sm:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleToggle}
        className="hover:bg-bg-muted focus-visible:outline-ring flex w-full items-center gap-3 rounded-lg px-3 py-3 text-start text-base font-medium transition-colors focus-visible:outline-2"
      >
        <Icon aria-hidden="true" className="size-5 shrink-0" />
        <span className="flex-1">{label}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "ms-auto size-5 shrink-0 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>

      <div
        inert={!isOpen}
        className="grid transition-all duration-200 ease-in-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div
            id={panelId}
            onClick={closePanel}
            className="flex flex-col gap-1 p-3"
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
