"use client";

import { useTranslations } from "next-intl";
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  LoaderCircle,
  CreditCard,
} from "lucide-react";

import { Button } from "@/shared/ui/button";
import { usePaymentVerification } from "../hooks/use-payment-verification";

interface Props {
  sessionId: string;
}

export default function PaymentVerification({ sessionId }: Props) {
  const t = useTranslations("paymentVerification");

  const tError = useTranslations("RouteError");
  const { data, isPending, isError, refetch, isFetching } =
    usePaymentVerification(sessionId);
  const isPaid =
    data?.paymentStatus === "paid" || data?.order.paymentStatus === "SUCCEEDED";

  let status: "loading" | "success" | "unpaid" | "error";
  if (!sessionId || isError) status = "error";
  else if (isPending) status = "loading";
  else status = isPaid ? "success" : "unpaid";

  const statusConfig = {
    loading: {
      icon: LoaderCircle,
      iconClass: "text-blue-600 animate-spin",
      bgClass: "bg-blue-50",
      title: t("loadingTitle"),
      description: t("loading"),
    },
    success: {
      icon: CheckCircle2,
      iconClass: "text-green-600",
      bgClass: "bg-green-50",
      title: t("successTitle"),
      description: t("successDescription"),
    },
    unpaid: {
      icon: XCircle,
      iconClass: "text-red-600",
      bgClass: "bg-red-50",
      title: t("unpaidTitle"),
      description: t("unpaidDescription"),
    },
    error: {
      icon: AlertCircle,
      iconClass: "text-amber-600",
      bgClass: "bg-amber-50",
      title: t("errorTitle"),
      description: t("errorDescription"),
    },
  };

  const currentStatus = statusConfig[status];

  const StatusIcon = currentStatus.icon;

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <section className="border-border bg-bg-primary w-full max-w-[480px] rounded-2xl border p-6 text-center shadow-sm sm:p-10">
        <div className="mb-6 flex justify-center">
          <div
            className={`flex size-24 items-center justify-center rounded-full ${currentStatus.bgClass}`}
          >
            <StatusIcon
              size={48}
              strokeWidth={1.8}
              className={currentStatus.iconClass}
            />
          </div>
        </div>

        <div className="text-text-secondary mb-4 flex items-center justify-center gap-2">
          <CreditCard size={18} />
          <span className="text-sm font-medium">{t("paymentLabel")}</span>
        </div>

        <h1 className="text-text-primary mb-3 text-2xl font-bold sm:text-3xl">
          {currentStatus.title}
        </h1>

        <p className="text-text-secondary mx-auto max-w-[340px] text-sm leading-7 sm:text-base">
          {currentStatus.description}
        </p>
        {status === "error" && sessionId && (
          <Button
            className="mt-4"
            disabled={isFetching}
            onClick={() => void refetch()}
          >
            {tError("retry")}
          </Button>
        )}
      </section>
    </main>
  );
}
