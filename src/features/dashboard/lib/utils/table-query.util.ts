const FIRST_PAGE = 1;

export type TableSearchParams = Record<string, string | string[] | undefined>;

interface TableQueryLimits {
  pageSize: number;
  maxPageSize: number;
  searchMaxLength: number;
}

function parsePositiveInteger(value: string | string[] | undefined) {
  if (typeof value !== "string" || !/^\d+$/.test(value)) return null;

  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= 1 ? parsed : null;
}

function readSearchQuery(
  value: string | string[] | undefined,
  maxLength: number,
) {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();

  if (!trimmed) return undefined;

  return trimmed.slice(0, maxLength);
}

/** Reads safe page, limit and search values from the URL. */
export function parseTableQuery(
  searchParams: TableSearchParams,
  { pageSize, maxPageSize, searchMaxLength }: TableQueryLimits,
) {
  return {
    page: parsePositiveInteger(searchParams.page) ?? FIRST_PAGE,
    limit: Math.min(
      parsePositiveInteger(searchParams.limit) ?? pageSize,
      maxPageSize,
    ),
    search: readSearchQuery(searchParams.search, searchMaxLength),
  };
}
