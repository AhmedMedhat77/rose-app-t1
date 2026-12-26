"use client";

import { Tabs, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { cn } from "cn";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";

import type { ReactNode } from "react";
import type { IOccasionsItem } from "@/shared/lib/types/occasion.types";

interface Props {
  occasions: IOccasionsItem[];
  sectionTitle: ReactNode;
  selectedOccasionId: string;
}

export default function MostPopularTabs({
  occasions,
  selectedOccasionId,
  sectionTitle,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleOccasionChange(occasionId: string) {
    const params = new URLSearchParams(searchParams.toString());

    params.set("occasionId", occasionId);

    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  }

  return (
    <div className="flex flex-col">
      <div className="my-4 flex flex-col gap-4 sm:my-6 lg:flex-row lg:items-center lg:justify-between">
        {sectionTitle}

        <Tabs
          value={selectedOccasionId}
          onValueChange={handleOccasionChange}
          className="w-full min-w-0 lg:w-fit"
        >
          <TabsList className="h-auto max-w-full justify-start overflow-x-auto">
            {occasions.map((occasion) => (
              <TabsTrigger
                key={occasion.id}
                value={occasion.id}
                className={cn(
                  "hover:bg-bg-muted dark:text-text-muted bg-bg-plain dark:bg-bg-subtle min-h-11 border-0",
                  "data-active:bg-bg-plain data-active:text-text-maroon",
                  "data-active:dark:bg-bg-subtle",
                  "data-active:hover:bg-bg-muted",
                  "data-disabled:bg-bg-muted data-disabled:text-text-muted",
                )}
              >
                {occasion.title}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
