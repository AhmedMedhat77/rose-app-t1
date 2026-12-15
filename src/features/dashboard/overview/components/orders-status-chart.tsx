"use client";

import { cn } from "cn";
import { useTranslations } from "next-intl";
import { Pie, PieChart, type PieLabelRenderProps } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { ChartContainer, type ChartConfig } from "@/shared/ui/chart";
import type { IAdminStatistics } from "../lib/types/statistics.types";

const ORDER_STATUSES = ["completed", "inProgress", "canceled"] as const;
type OrderStatus = (typeof ORDER_STATUSES)[number];

interface OrdersStatusChartProps {
  className?: string;
  ordersStatus: IAdminStatistics["orderStatus"];
}

function getOrderStatusChartData(
  ordersStatus: IAdminStatistics["orderStatus"],
  chartConfig: Record<OrderStatus, { color: string }>,
) {
  const totalOrders = ORDER_STATUSES.reduce(
    (total, status) => total + ordersStatus[status].count,
    0,
  );
  const chartData = ORDER_STATUSES.map((status) => {
    const count = ordersStatus[status].count;

    return {
      status,
      count,
      percent: totalOrders === 0 ? 0 : Math.round((count / totalOrders) * 100),
      fill: chartConfig[status].color,
    };
  });

  return { chartData, totalOrders };
}

function renderOrderStatusLabel({
  cx,
  cy,
  midAngle,
  outerRadius,
  payload,
}: PieLabelRenderProps) {
  const count: unknown = payload?.count;
  const percent: unknown = payload?.percent;

  if (
    typeof cx !== "number" ||
    typeof cy !== "number" ||
    typeof midAngle !== "number" ||
    typeof outerRadius !== "number" ||
    typeof count !== "number" ||
    count <= 0 ||
    typeof percent !== "number"
  ) {
    return null;
  }

  const radians = (-midAngle * Math.PI) / 180;
  const x = cx + outerRadius * Math.cos(radians);
  const y = cy + outerRadius * Math.sin(radians);

  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={16}
        fill="var(--bg-subtle)"
        style={{ filter: "drop-shadow(var(--shadow-outline))" }}
      />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--text-plain)"
        fontWeight={700}
        fontSize="0.625rem"
      >
        {percent}%
      </text>
    </g>
  );
}

export default function OrdersStatusChart({
  className,
  ordersStatus,
}: OrdersStatusChartProps) {
  // Translation
  const t = useTranslations("Overview");

  const chartConfig = {
    completed: {
      label: t("completed"),
      color: "var(--bg-success)",
    },
    inProgress: {
      label: t("inProgress"),
      color: "var(--color-blue-500)",
    },
    canceled: {
      label: t("canceled"),
      color: "var(--bg-danger)",
    },
  } satisfies ChartConfig;

  // Variables
  const { chartData, totalOrders } = getOrderStatusChartData(
    ordersStatus,
    chartConfig,
  );

  return (
    <Card
      className={cn(
        "bg-bg-plain flex w-full flex-col rounded-2xl p-4 ring-0",
        className,
      )}
    >
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-text-plain text-center text-2xl font-semibold">
          {t("ordersStatus")}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        {totalOrders === 0 ? (
          <div className="flex h-70 items-center justify-center">
            <p>{t("noOrders")}</p>
          </div>
        ) : (
          <>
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
                  label={renderOrderStatusLabel}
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
          </>
        )}
      </CardContent>
    </Card>
  );
}
