"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

import { usePushNotifications } from "../hooks/use-push-notifications";

export function NotificationToggle() {
  const t = useTranslations("Header");
  const { state, isRetrying, retry, setEnabled } = usePushNotifications();

  if (state === "loading") {
    return (
      <Button variant="outline" size="sm" loading disabled>
        {t("pushBusy")}
      </Button>
    );
  }
  if (state === "hidden") return null;

  if (state === "unsupported")
    return <p className="text-text-soft text-sm">{t("pushUnsupported")}</p>;

  if (state === "denied")
    return <p className="text-text-soft text-sm">{t("pushDenied")}</p>;

  if (state === "error") {
    return (
      <div className="flex flex-col items-start gap-1">
        <p role="alert" className="text-text-danger text-xs">
          {t("pushError")}
        </p>
        <Button
          variant="outline"
          size="sm"
          loading={isRetrying}
          onClick={retry}
        >
          {t("pushRetry")}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-1">
      {state === "on" ? (
        <Button variant="outline" size="sm" onClick={() => setEnabled(false)}>
          {t("pushDisable")}
        </Button>
      ) : (
        <Button
          variant="primary"
          size="sm"
          onClick={() => setEnabled(true)}
          loading={state === "busy"}
          disabled={state === "busy"}
        >
          {state === "busy" ? t("pushBusy") : t("pushEnable")}
        </Button>
      )}
      {state === "off" && (
        <p className="text-text-soft text-xs">{t("pushNotEnabled")}</p>
      )}
    </div>
  );
}
