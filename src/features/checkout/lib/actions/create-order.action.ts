"use server";

import { apiFetch } from "@/shared/lib/apis/fetch.api";
import type {
  ICreateOrderPayload,
  ICreateOrderResponse,
} from "../../types/checkout.types";

export async function createOrderAction(body: ICreateOrderPayload) {
  return apiFetch<ICreateOrderResponse>("/orders", {
    method: "POST",
    auth: true,
    body,
    cache: "no-store",
  });
}
