"use client";

import type { ReactNode } from "react";

import { usePathname } from "@/i18n/navigation";

interface ShowOnPathProps {
  paths: string[];
  children: ReactNode;
}

export function ShowOnPath({ paths, children }: ShowOnPathProps) {
  const pathname = usePathname();

  const isVisible = paths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  return isVisible ? <>{children}</> : null;
}
