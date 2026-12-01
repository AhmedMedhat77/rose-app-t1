"use client";
import { useTranslations } from "next-intl";
import { Check, ChevronDown, Monitor, Moon, Sun, SunMoon } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  parseTheme,
  themeModes,
  useTheme,
} from "@/shared/providers/theme.context";
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/toggle-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Button } from "@/shared/ui/button";
import { cn } from "cn";

const icons = {
  light: Sun,
  system: Monitor,
  dark: Moon,
} as const;

type ThemeModeProps = {
  variant?: "header" | "drawer";
};

export function ThemeMode({ variant = "header" }: ThemeModeProps) {
  const t = useTranslations("theme");
  const { theme, setTheme } = useTheme();

  const icon =
    theme === "light" ? (
      <Sun aria-hidden="true" className="size-6" />
    ) : theme === "dark" ? (
      <Moon aria-hidden="true" className="size-6" />
    ) : (
      <Monitor aria-hidden="true" className="size-6" />
    );

  if (variant === "drawer") {
    return <ThemeModeDrawer />;
  }

  return (
    <>
      {/* mobile nav bar drop down menu below sm */}

      {/* Single icon menu below lg and above md */}
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label={t("label")}
              className="dark:text-text-plain ms-1 hidden shrink-0 items-center justify-center rounded-md bg-transparent text-zinc-700 transition-colors sm:inline-flex lg:hidden"
            >
              {icon}
            </Button>
          }
        />
        <DropdownMenuContent align="end">
          <DropdownMenuRadioGroup
            value={theme}
            onValueChange={(value) => setTheme(parseTheme(String(value)))}
          >
            {themeModes.map((mode) => {
              const Icon = icons[mode];

              return (
                <DropdownMenuRadioItem
                  key={mode}
                  value={mode}
                  className="text-text-plain data-checked:bg-bg-muted data-checked:text-text-primary"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  <span className="flex-1">{t(mode)}</span>
                </DropdownMenuRadioItem>
              );
            })}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Segmented control from lg up */}
      <ToggleGroup
        aria-label={t("label")}
        value={[theme]}
        onValueChange={(value) => {
          const next = value[0];
          if (next) setTheme(parseTheme(next));
        }}
        className={cn(
          "border-border-soft bg-bg-plain ms-4 hidden h-9 w-24 items-center gap-0 rounded-full border p-0.75 lg:inline-flex lg:h-10 lg:w-27",
        )}
      >
        {themeModes.map((mode) => {
          const Icon = icons[mode];

          return (
            <ToggleGroupItem
              key={mode}
              value={mode}
              aria-label={t(mode)}
              title={t(mode)}
              className={cn(
                "text-text-plain size-7 min-w-0 flex-1 rounded-full px-0 sm:size-8.5",
                "hover:bg-transparent",
                "focus-visible:ring-ring focus-visible:ring-2",
                "focus-visible:ring-offset-background focus-visible:ring-offset-1",
                "data-pressed:bg-bg-soft dark:data-pressed:bg-bg-muted data-pressed:shadow-sm",
              )}
            >
              <Icon
                aria-hidden="true"
                className="size-4.5 shrink-0"
                strokeWidth={2}
              />
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
    </>
  );
}

function ThemeModeDrawer() {
  const t = useTranslations("theme");
  const { theme, setTheme } = useTheme();

  // State
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Functions
  const closePanel = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleSelectTheme = (mode: (typeof themeModes)[number]) => {
    setTheme(parseTheme(mode));
    closePanel();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closePanel();
    }
  };

  const handleToggle = () => setIsOpen((open) => !open);

  // Variables (derived)
  const isSelected = (mode: (typeof themeModes)[number]) => theme === mode;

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
        <SunMoon aria-hidden="true" className="size-5 shrink-0" />
        <span className="flex-1">{t("label")}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "ms-auto size-5 shrink-0 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>

      <div
        className="grid transition-all duration-200 ease-in-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div
            id={panelId}
            role="radiogroup"
            aria-label={t("label")}
            className="flex flex-col gap-1 p-3"
          >
            {themeModes.map((mode) => {
              const Icon = icons[mode];
              const selected = isSelected(mode);

              return (
                <button
                  key={mode}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelectTheme(mode)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-3 text-start text-sm font-medium transition-colors",
                    selected
                      ? "bg-bg-muted text-text-primary"
                      : "text-text-plain hover:bg-bg-muted",
                  )}
                >
                  <Icon aria-hidden="true" className="size-4.5 shrink-0" />
                  <span className="flex-1">{t(mode)}</span>
                  {selected ? (
                    <Check
                      aria-hidden="true"
                      className="text-text-primary size-4.5 shrink-0"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
