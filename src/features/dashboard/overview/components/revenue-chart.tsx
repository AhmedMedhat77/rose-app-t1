"use client";

import { cn } from "cn";
import { useTranslations } from "next-intl";
import { LoaderCircle } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";

import type { TStatisticsQuery } from "../lib/schemas/statistics.schema";
import type { IAdminStatistics } from "../lib/types/statistics.types";

type TRevenuePeriod = TStatisticsQuery["revenuePeriod"];

interface RevenueChartProps {
  className?: string;
  revenue: IAdminStatistics["revenue"];
  period: TRevenuePeriod;
  isLoading: boolean;
  onPeriodChange: (period: TRevenuePeriod) => void;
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
  period,
  isLoading,
  onPeriodChange,
}: RevenueChartProps) {
  // Translation
  const t = useTranslations("Overview");

  // Variables
  const points = revenue.period === period ? revenue.points : [];

  return (
    <Tabs
      aria-busy={isLoading}
      className={cn("h-full", className)}
      value={period}
      onValueChange={(value) => {
        if (value === "monthly" || value === "week") {
          onPeriodChange(value);
        }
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
          <div className="relative">
            <TabsContent value="monthly">
              <PeriodChart points={points} emptyLabel={t("noMonthlyData")} />
            </TabsContent>
            <TabsContent value="week">
              <PeriodChart points={points} emptyLabel={t("noWeeklyData")} />
            </TabsContent>

            {isLoading && (
              <div
                role="status"
                aria-live="polite"
                className="bg-bg-plain/60 absolute inset-0 flex items-center justify-center rounded-lg"
              >
                <LoaderCircle
                  aria-hidden="true"
                  className="text-text-maroon size-6 animate-spin"
                />
                <span className="sr-only">{t("loading")}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Tabs>
  );
}

function PeriodChart({ points, emptyLabel }: PeriodChartProps) {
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
          <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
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
          fill="url(#fillRevenue)"
          fillOpacity={1}
          stroke="#A6252A"
        />
      </AreaChart>
    </ChartContainer>
  );
}
