"use client";

import { cn } from "cn";
import { useTranslations } from "next-intl";
import { Pie, PieChart } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { ChartContainer, type ChartConfig } from "@/shared/ui/chart";
import type { IAdminStatistics } from "../lib/types/statistics.types";

const STATUS_FILL = {
  completed: "var(--bg-success)",
  inProgress: "var(--color-blue-500)",
  canceled: "var(--bg-danger)",
};

// types
interface OrdersStatusProps {
  className?: string;
  ordersStatus: IAdminStatistics["orderStatus"];
}

export default function OrdersStatusChart({
  className,
  ordersStatus,
}: OrdersStatusProps) {
  // translations
  const t = useTranslations("Overview");

  const chartData = (
    Object.keys(STATUS_FILL) as (keyof typeof STATUS_FILL)[]
  ).map((status) => ({
    status,
    count: ordersStatus[status].count,
    percent: ordersStatus[status].percent,
    fill: STATUS_FILL[status],
  }));

  const chartConfig = {
    completed: {
      label: t("completed"),
      color: "var(--chart-1)",
    },
    inProgress: {
      label: t("inProgress"),
      color: "var(--chart-2)",
    },
    canceled: {
      label: t("canceled"),
      color: "var(--chart-3)",
    },
  } satisfies ChartConfig;

  return (
    <Card
      className={cn(
        "radius-2xl bg-bg-plain flex w-full flex-col p-4 ring-0",
        className,
      )}
    >
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-text-plain text-center text-2xl font-semibold">
          {t("ordersStatus")}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-70 w-full"
        >
          <PieChart>
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="status"
              innerRadius={"35%"}
              outerRadius={"70%"}
              labelLine={false}
              label={(props) => {
                const { cx, cy, midAngle, innerRadius, outerRadius, payload } =
                  props;

                if (
                  typeof cx !== "number" ||
                  typeof cy !== "number" ||
                  typeof midAngle !== "number" ||
                  typeof innerRadius !== "number" ||
                  typeof outerRadius !== "number"
                ) {
                  return null;
                }

                if (payload.count <= 0) return null;

                const radians = (-midAngle * Math.PI) / 180;
                const radius = outerRadius;
                const x = cx + radius * Math.cos(radians);
                const y = cy + radius * Math.sin(radians);

                return (
                  <g>
                    <circle
                      cx={x}
                      cy={y}
                      r={16}
                      fill="var(--bg-subtle)"
                      style={{
                        filter: "drop-shadow(0 0 2px rgb(0 0 0 / 25%))",
                      }}
                    />
                    <text
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="var(--foreground)"
                      fontWeight={700}
                    >
                      {payload.percent}
                    </text>
                  </g>
                );
              }}
            />
          </PieChart>
        </ChartContainer>
        {/* custom legend */}
        <div className="mx-auto mt-2 grid max-w-69 gap-3">
          {chartData.map((item) => (
            <div
              key={item.status}
              className="grid grid-cols-[12px_1fr_auto] items-center gap-2"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.fill }}
              />

              <span className="text-sm font-medium">
                {chartConfig[item.status].label}
              </span>

              <span className="text-sm font-semibold tabular-nums">
                {item.count} ({item.percent}%)
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
