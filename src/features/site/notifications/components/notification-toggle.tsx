"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { addToast } from "@/shared/ui/toast";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { useTranslations } from "next-intl";
import {
  disablePush,
  enablePush,
  getVapidPublicKey,
  hasActiveSubscription,
  isPushSupported,
} from "../lib/utils/push.util";
import { Button } from "@/shared/ui/button";

type State =
  | "loading"
  | "hidden"
  | "unsupported"
  | "denied"
  | "off"
  | "on"
  | "busy"
  | "error";

// Reads the current push state without touching React state
async function readPushState(): Promise<State> {
  if (!isPushSupported()) return "unsupported";
  const key = await getVapidPublicKey();
  if (!key) return "hidden";
  if (Notification.permission === "denied") return "denied";
  return (await hasActiveSubscription()) ? "on" : "off";
}

export function NotificationToggle() {
  // Translation
  const t = useTranslations("Header");

  // Session
  const { status } = useSession();

  // State
  const [state, setState] = useState<State>("loading");
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    let cancelled = false;

    readPushState()
      .catch((): State => "error")
      .then((next) => {
        if (!cancelled) setState(next);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleRetry = async () => {
    setIsRetrying(true);
    try {
      setState(await readPushState());
    } catch {
      setState("error");
    } finally {
      setIsRetrying(false);
    }
  };

  const handleEnable = async () => {
    setState("busy");
    try {
      const result = await enablePush();
      if (result === "denied") {
        addToast(TOAST_STATE.Unsuccessful, t("pushDenied"));
        setState("denied");
      } else {
        addToast(TOAST_STATE.Successful, t("pushEnabled"));
        setState("on");
      }
    } catch {
      addToast(TOAST_STATE.Unsuccessful, t("pushError"));
      setState("error");
    }
  };

  const handleDisable = async () => {
    setState("busy");
    try {
      await disablePush();
      addToast(TOAST_STATE.Successful, t("pushDisabled"));
      setState("off");
    } catch {
      addToast(TOAST_STATE.Unsuccessful, t("pushError"));
      setState("error");
    }
  };

  if (status !== "authenticated") return null;
  if (state === "loading" || state === "hidden") return null;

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
          onClick={() => void handleRetry()}
        >
          {t("pushRetry")}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-1">
      {state === "on" ? (
        <Button variant="outline" size="sm" onClick={handleDisable}>
          {t("pushDisable")}
        </Button>
      ) : (
        <Button
          variant="primary"
          size="sm"
          onClick={handleEnable}
          loading={state === "busy"}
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
