"use client";

import { cn } from "cn";
import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";

import type { IAdminStatistics } from "../lib/types/statistics.types";

interface RevenueChartProps {
  className?: string;
  revenue: IAdminStatistics["revenue"];
}

interface PeriodChartProps {
  points: IAdminStatistics["revenue"]["points"];
  emptyLabel: string;
}

const triggerTabsClass =
  "hover:bg-bg-muted dark:text-text-muted text-text-soft bg-bg-plain border-0 data-active:bg-bg-plain data-active:text-text-maroon data-active:hover:bg-bg-muted data-disabled:bg-bg-muted data-disabled:text-text-muted";

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export default function RevenueChart({
  revenue,
  className,
}: RevenueChartProps) {
  // Translation
  const t = useTranslations("Overview");

  // State
  const [period, setPeriod] = useState<"monthly" | "week">("monthly");

  // Variables
  const points = revenue.period === period ? revenue.points : [];

  return (
    <Tabs
      className={cn("h-full", className)}
      value={period}
      onValueChange={(value) => {
        if (value === "monthly" || value === "week") setPeriod(value);
      }}
    >
      <Card className="radius-2xl bg-bg-plain flex h-full w-full flex-col px-6 py-4 ring-0">
        <CardHeader className="flex flex-row items-center justify-between gap-3 pb-0">
          <CardTitle className="text-text-plain text-2xl font-semibold">
            {t("revenue")}
          </CardTitle>
          <TabsList>
            <TabsTrigger className={triggerTabsClass} value="monthly">
              {t("monthly")}
            </TabsTrigger>
            <TabsTrigger className={triggerTabsClass} value="week">
              {t("weekly")}
            </TabsTrigger>
          </TabsList>
        </CardHeader>
        <CardContent>
          <TabsContent value="monthly">
            <PeriodChart
              points={period === "monthly" ? points : []}
              emptyLabel={t("noMonthlyData")}
            />
          </TabsContent>
          <TabsContent value="week">
            <PeriodChart
              points={period === "week" ? points : []}
              emptyLabel={t("noWeeklyData")}
            />
          </TabsContent>
        </CardContent>
      </Card>
    </Tabs>
  );
}

function PeriodChart({ points, emptyLabel }: PeriodChartProps) {
  const gradientId = useId().replace(/:/g, "");

  if (!points.length) {
    return (
      <p className="text-text-muted flex aspect-video w-full items-center justify-center text-sm">
        {emptyLabel}
      </p>
    );
  }

  // Variables
  const chartData = points.map(({ label, revenue }) => ({ label, revenue }));

  return (
    <ChartContainer config={chartConfig}>
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: -20,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} tickCount={3} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />

        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--bg-maroon-secondary)"
              stopOpacity={0.5}
            />
            <stop offset="100%" stopColor="#F8B1EF" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          dataKey="revenue"
          type="natural"
          fill={`url(#${gradientId})`}
          fillOpacity={1}
          stroke="#A6252A"
        />
      </AreaChart>
    </ChartContainer>
  );
}
