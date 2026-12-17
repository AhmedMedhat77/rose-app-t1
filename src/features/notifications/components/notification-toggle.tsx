"use client";

import { useEffect, useState } from "react";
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
import { useSession } from "next-auth/react";
type State =
  | "loading"
  | "hidden"
  | "unsupported"
  | "denied"
  | "off"
  | "on"
  | "busy"
  | "error";

async function resolveInitialState(): Promise<State> {
  if (!isPushSupported()) return "unsupported";
  const key = await getVapidPublicKey();
  if (!key) return "hidden";
  if (Notification.permission === "denied") return "denied";
  return (await hasActiveSubscription()) ? "on" : "off";
}

export function NotificationToggle() {
  //Translations
  const t = useTranslations("Header");
  //States
  const [state, setState] = useState<State>("loading");
  const { status } = useSession();

  useEffect(() => {
    if (status !== "authenticated") return;

    let cancelled = false;

    (async () => {
      const next = await resolveInitialState();
      if (!cancelled) setState(next);
    })();

    return () => {
      cancelled = true;
    };
  }, [status]);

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
      {(state === "off" || state === "error") && (
        <p className="text-text-soft text-xs">{t("pushNotEnabled")}</p>
      )}
      {state === "error" && (
        <p role="alert" className="text-text-danger text-xs">
          {t("pushError")}
        </p>
      )}
    </div>
  );
}
