"use client";

import { useEffect, useState } from "react";
import { addToast } from "@/shared/ui/toast";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { getVapidPublicKey } from "../lib/apis/notification-vapid-public-key.api";
import { useTranslations } from "next-intl";
import {
  disablePush,
  enablePush,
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

async function resolvePushState(): Promise<State> {
  if (!isPushSupported()) {
    return "unsupported";
  }

  const keyResult = await getVapidPublicKey();
  if (keyResult.status === "not-configured") {
    return "hidden";
  }
  if (keyResult.status === "error") {
    return "error";
  }
  if (Notification.permission === "denied") {
    return "denied";
  }

  return (await hasActiveSubscription()) ? "on" : "off";
}

export function NotificationToggle() {
  // Translation
  const t = useTranslations("Header");

  // State
  const [state, setState] = useState<State>("loading");
  const [isRetrying, setIsRetrying] = useState(false);

  // Functions
  const loadPushState = async () => {
    setIsRetrying(true);
    try {
      setState(await resolvePushState());
    } finally {
      setIsRetrying(false);
    }
  };

  // Effects
  useEffect(() => {
    let isCancelled = false;

    void (async () => {
      const nextState = await resolvePushState();
      if (!isCancelled) {
        setState(nextState);
      }
    })();

    return () => {
      isCancelled = true;
    };
  }, []);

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
          onClick={() => void loadPushState()}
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
