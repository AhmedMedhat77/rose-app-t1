"use client";

import { useId, useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LoaderCircle } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceArea,
  ReferenceDot,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "cn";

import { formatCurrency } from "@/shared/lib/utils/currency.util";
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
type RevenuePoint = IAdminStatistics["revenue"]["points"][number];

interface RevenueChartProps {
  className?: string;
  revenue: IAdminStatistics["revenue"];
  period: TRevenuePeriod;
  isLoading: boolean;
  onPeriodChange: (period: TRevenuePeriod) => void;
}

interface PeriodChartProps {
  points: RevenuePoint[];
  period: TRevenuePeriod;
}

const triggerTabsClass =
  "hover:bg-bg-muted dark:text-text-muted text-text-soft bg-bg-plain border-0 data-active:bg-bg-plain data-active:text-text-maroon data-active:font-semibold data-active:hover:bg-bg-muted data-disabled:bg-bg-muted data-disabled:text-text-muted";

export default function RevenueChart({
  revenue,
  className,
  period,
  isLoading,
  onPeriodChange,
}: RevenueChartProps) {
  const t = useTranslations("Overview");

  function handlePeriodChange(value: string) {
    if (value === "monthly" || value === "week") {
      onPeriodChange(value);
    }
  }

  return (
    <Tabs
      aria-busy={isLoading}
      className={cn("h-full", className)}
      value={period}
      onValueChange={handlePeriodChange}
    >
      <Card className="radius-2xl bg-bg-plain flex h-full w-full flex-col px-6 py-4 ring-0">
        <CardHeader className="flex flex-row items-center justify-between gap-3 pb-0">
          <CardTitle className="text-text-plain text-2xl font-semibold">
            {t("revenue")}
          </CardTitle>
          <TabsList aria-label={t("periodSelector")}>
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
            <p aria-live="polite" className="sr-only">
              {t("periodChanged", {
                period: t(period === "monthly" ? "monthly" : "weekly"),
              })}
            </p>
            <TabsContent value="monthly">
              <PeriodChart
                points={revenue.period === "monthly" ? revenue.points : []}
                period="monthly"
              />
            </TabsContent>
            <TabsContent value="week">
              <PeriodChart
                points={revenue.period === "week" ? revenue.points : []}
                period="week"
              />
            </TabsContent>

            {isLoading && (
              <div
                aria-live="polite"
                className="bg-bg-plain/60 absolute inset-0 flex items-center justify-center rounded-lg"
                role="status"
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

function PeriodChart({ points, period }: PeriodChartProps) {
  const t = useTranslations("Overview");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const summaryId = useId();
  const gradientId = `fillRevenue-${summaryId.replace(/:/g, "")}`;

  const chartData = useMemo(
    () =>
      points.map((point) => ({
        ...point,
        chartLabel: isRTL ? localizeRevenueLabel(point, period) : point.label,
      })),
    [isRTL, period, points],
  );
  const chartConfig = useMemo(
    () =>
      ({
        revenue: {
          label: t("revenue"),
          color: "var(--chart-1)",
        },
      }) satisfies ChartConfig,
    [t],
  );
  const peakPoint = useMemo(() => {
    if (!chartData.length) return null;

    return chartData.reduce(
      (peak, point, index) =>
        point.revenue > peak.point.revenue ? { point, index } : peak,
      { point: chartData[0], index: 0 },
    );
  }, [chartData]);
  const summary = useMemo(() => {
    if (!chartData.length) return null;

    return chartData.reduce(
      (totals, point) => ({
        highest: Math.max(totals.highest, point.revenue),
        lowest: Math.min(totals.lowest, point.revenue),
        total: totals.total + point.revenue,
      }),
      {
        highest: chartData[0].revenue,
        lowest: chartData[0].revenue,
        total: 0,
      },
    );
  }, [chartData]);

  if (!chartData.length) {
    return (
      <p className="text-text-muted flex aspect-video w-full items-center justify-center text-sm">
        {t(period === "monthly" ? "noMonthlyData" : "noWeeklyData")}
      </p>
    );
  }

  return (
    <>
      <div
        aria-describedby={summaryId}
        aria-label={t("revenue")}
        className="w-full"
        role="img"
      >
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 36,
              left: isRTL ? 12 : -20,
              right: isRTL ? -20 : 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="chartLabel"
              reversed={isRTL}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ className: "dark:fill-text-plain" }}
            />
            <YAxis
              orientation={isRTL ? "right" : "left"}
              tickFormatter={(value: number) => formatCurrency(value, locale)}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ className: "dark:fill-text-plain" }}
              width={70}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  formatter={(value) =>
                    typeof value === "number"
                      ? formatCurrency(value, locale)
                      : value
                  }
                />
              }
            />
            <defs>
              <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--bg-maroon-secondary)"
                  stopOpacity={0.5}
                />
                <stop
                  offset="100%"
                  stopColor="var(--bg-primary-fade)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <Area
              activeDot={{
                fill: "var(--bg-danger)",
                r: 5,
                stroke: "var(--color-white)",
                strokeWidth: 2,
              }}
              dataKey="revenue"
              type="natural"
              fill={`url(#${gradientId})`}
              fillOpacity={1}
              stroke="var(--bg-danger)"
            />
            {peakPoint && peakPoint.point.revenue > 0 && (
              <>
                <ReferenceArea
                  fill="var(--color-white)"
                  fillOpacity={0.4}
                  pointerEvents="none"
                  x1={chartData[Math.max(0, peakPoint.index - 1)].chartLabel}
                  x2={
                    chartData[
                      Math.min(chartData.length - 1, peakPoint.index + 1)
                    ].chartLabel
                  }
                />
                <ReferenceDot
                  fill="var(--bg-danger)"
                  pointerEvents="none"
                  r={6}
                  stroke="var(--color-white)"
                  strokeWidth={2}
                  x={peakPoint.point.chartLabel}
                  y={peakPoint.point.revenue}
                  label={(labelProps) => {
                    const { x, y, width, height } = labelProps.viewBox ?? {};
                    if (
                      typeof x !== "number" ||
                      typeof y !== "number" ||
                      typeof width !== "number" ||
                      typeof height !== "number"
                    ) {
                      return null;
                    }
                    const cx = x + width / 2;
                    const cy = y + height / 2;

                    const isVisualStart = isRTL
                      ? peakPoint.index === chartData.length - 1
                      : peakPoint.index === 0;
                    const isVisualEnd = isRTL
                      ? peakPoint.index === 0
                      : peakPoint.index === chartData.length - 1;
                    const textAnchor =
                      chartData.length === 1
                        ? "middle"
                        : isVisualStart
                          ? "start"
                          : isVisualEnd
                            ? "end"
                            : "middle";

                    return (
                      <text
                        fill="var(--text-danger)"
                        fontWeight={700}
                        pointerEvents="none"
                        textAnchor={textAnchor}
                        x={cx}
                        y={cy - 12}
                      >
                        {formatCurrency(peakPoint.point.revenue, locale)}
                      </text>
                    );
                  }}
                />
              </>
            )}
          </AreaChart>
        </ChartContainer>
      </div>
      {summary && (
        <>
          {/* Provide screen-reader users with a concise description of the chart's key statistics. */}
          <p className="sr-only" id={summaryId}>
            {t("chartSummary", {
              highest: formatCurrency(summary.highest, locale),
              lowest: formatCurrency(summary.lowest, locale),
              total: formatCurrency(summary.total, locale),
            })}
          </p>
          <table className="sr-only">
            <caption>{t("revenueTableCaption")}</caption>
            <thead>
              <tr>
                <th scope="col">{t("period")}</th>
                <th scope="col">{t("revenue")}</th>
              </tr>
            </thead>
            <tbody>
              {chartData.map((point) => (
                <tr key={point.period}>
                  <th scope="row">{point.chartLabel}</th>
                  <td>{formatCurrency(point.revenue, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </>
  );
}

function localizeRevenueLabel(point: RevenuePoint, period: TRevenuePeriod) {
  const dateValue =
    period === "monthly"
      ? `${point.period}-01T12:00:00Z`
      : `${point.period}T12:00:00Z`;
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return point.label;

  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    month: period === "monthly" ? "short" : undefined,
    weekday: period === "week" ? "short" : undefined,
    timeZone: "UTC",
  }).format(date);
}
