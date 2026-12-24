import { Badge } from "@/shared/ui/badge";
import { Package } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "cn";

interface ProductStockBadgeProps {
  stock: number;
}

export function ProductStockBadge({ stock }: ProductStockBadgeProps) {
  const t = useTranslations("Product");
  const inStock = stock > 0;

  return (
    <Badge
      variant="subtle"
      className={cn(
        "gap-2 py-3",
        !inStock && "bg-bg-danger text-text-inverse hover:bg-bg-danger",
      )}
    >
      <Package aria-hidden="true" className="size-4" />
      <span className="font-semibold">
        {inStock ? t("stockLeft", { count: stock }) : t("outOfStock")}
      </span>
    </Badge>
  );
}
