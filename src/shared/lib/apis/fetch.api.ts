import "server-only";

import { API_URL } from "@/shared/lib/constants/config.constant";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import type { ISuccessResponse } from "@/shared/lib/types/api";

export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type ApiQuery = Record<string, string | number | boolean | undefined>;

export interface ApiFetchOptions extends Omit<RequestInit, "method" | "body"> {
  method?: ApiMethod;
  /** Plain objects are JSON-encoded. FormData, strings, and blobs are sent as-is. */
  body?: unknown;
  /** Query params appended to the URL. Undefined values are skipped. */
  query?: ApiQuery;
  /**
   * `true` sends the current session access token and throws 401 when signed out.
   * A string is sent as the bearer token directly.
   */
  auth?: boolean | string;
  next?: { revalidate?: number | false; tags?: string[] };
  baseUrl?: string;
  normalizeSuccess?: (body: unknown, code: number) => unknown;
}

export class ApiError extends Error {
  readonly status = false;

  constructor(
    readonly code: number,
    message: string,
    readonly fieldPaths: string[] = [],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiRecord = Record<string, unknown>;

function isRecord(value: unknown): value is ApiRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function resolveToken(auth: ApiFetchOptions["auth"]) {
  if (!auth) return undefined;
  if (typeof auth === "string") return auth;

  const session = await getSessionToken();
  if (!session?.accessToken) throw new ApiError(401, "Unauthorized");
  return session.accessToken;
}

function requireApiBase(baseUrl: string | undefined) {
  if (!baseUrl) throw new ApiError(500, "API_URL is not configured");

  const withSlash = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  let base: URL;

  try {
    base = new URL(withSlash);
  } catch {
    throw new ApiError(500, "API_URL is not configured");
  }

  if (base.protocol !== "http:" && base.protocol !== "https:") {
    throw new ApiError(500, "API_URL is not configured");
  }

  return base;
}

function buildUrl(path: string, baseUrl: string | undefined, query?: ApiQuery) {
  const base = requireApiBase(baseUrl);
  const url = new URL(path.replace(/^\//, ""), base);
  if (url.origin !== base.origin) {
    throw new ApiError(500, "Invalid API path");
  }

  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }

  return url;
}

function isRawBody(body: unknown): body is BodyInit {
  return (
    typeof body === "string" ||
    body instanceof FormData ||
    body instanceof Blob ||
    body instanceof URLSearchParams ||
    body instanceof ArrayBuffer
  );
}

function encodeBody(body: unknown, headers: Headers) {
  if (body === undefined) return undefined;
  if (body instanceof FormData) headers.delete("Content-Type");
  if (isRawBody(body)) return body;

  headers.set("Content-Type", "application/json");
  return JSON.stringify(body);
}

async function readBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return undefined;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function bodyMessage(data: unknown) {
  if (!isRecord(data) || typeof data.message !== "string" || !data.message) {
    return undefined;
  }

  return data.message;
}

function responseError(response: Response, data: unknown) {
  const errors =
    isRecord(data) && Array.isArray(data.errors) ? data.errors : [];
  const fieldPaths = errors.flatMap((error: unknown) =>
    isRecord(error) && typeof error.path === "string" ? [error.path] : [],
  );
  return new ApiError(
    response.status,
    bodyMessage(data) ?? (response.statusText || "Request failed"),
    fieldPaths,
  );
}

function readSuccess<T>(
  response: Response,
  data: unknown,
): ISuccessResponse<T> {
  if (
    !isRecord(data) ||
    data.status !== true ||
    typeof data.code !== "number"
  ) {
    throw responseError(response, data);
  }

  return {
    status: true,
    code: data.code,
    message: typeof data.message === "string" ? data.message : "",
    payload: ("payload" in data ? data.payload : undefined) as T,
  };
}

/**
 * Server-side fetch against API_URL.
 * Returns the success envelope. `T` is `payload`.
 * Throws ApiError on a non-2xx status, `{ status: false }`, or a 2xx body without `status: true` and a numeric `code`.
 */
export async function apiFetch<T>(
  path: string,
  {
    method = "GET",
    body,
    query,
    auth,
    headers,
    baseUrl = API_URL,
    normalizeSuccess,
    ...init
  }: ApiFetchOptions = {},
): Promise<ISuccessResponse<T>> {
  const token = await resolveToken(auth);
  const finalHeaders = new Headers(headers);
  finalHeaders.set("Accept", "application/json");
  if (token) finalHeaders.set("Authorization", `Bearer ${token}`);

  const response = await fetch(buildUrl(path, baseUrl, query), {
    ...init,
    method,
    headers: finalHeaders,
    body: encodeBody(body, finalHeaders),
  });
  const data = await readBody(response);
  if (!response.ok || (isRecord(data) && data.status === false)) {
    throw responseError(response, data);
  }
  const success = normalizeSuccess
    ? normalizeSuccess(data, response.status)
    : data;
  return readSuccess<T>(response, success);
}
