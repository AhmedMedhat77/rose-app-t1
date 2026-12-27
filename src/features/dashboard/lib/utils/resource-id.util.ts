import { ApiError } from "@/shared/lib/apis/fetch.api";

/** Rejects empty, whitespace-padded, or path-traversal IDs before URL interpolation. */
export function assertValidResourceId(id: string, resourceName = "resource") {
  if (
    typeof id !== "string" ||
    !id ||
    id.trim() !== id ||
    id === "." ||
    id === ".." ||
    id.includes("/") ||
    id.includes("\\")
  ) {
    throw new ApiError(400, `Invalid ${resourceName} id`);
  }
}
