import type { ReactNode } from "react";
import { MapPin } from "lucide-react";
import { cn } from "cn";

type AddressListEmptyProps = {
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
};

export default function AddressListEmpty({
  title,
  description,
  children,
  className,
}: AddressListEmptyProps) {
  return (
    <div
      className={cn(
        "border-border-muted flex flex-col items-center gap-4 rounded-lg border border-dashed px-6 py-10 text-center",
        className,
      )}
    >
      <span className="bg-bg-primary-fade text-text-primary flex size-14 items-center justify-center rounded-full">
        <MapPin aria-hidden="true" className="size-7" />
      </span>

      <div role="status" className="flex flex-col gap-1">
        <p className="text-text-plain text-lg font-bold">{title}</p>
        {description && (
          <p className="text-text-muted text-sm">{description}</p>
        )}
      </div>

      {children}
    </div>
  );
}
