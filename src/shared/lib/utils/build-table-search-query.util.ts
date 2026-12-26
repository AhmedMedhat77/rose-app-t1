const FIRST_PAGE = "1";

export function buildTableSearchQuery(
  searchParams: URLSearchParams,
  value: string,
) {
  const params = new URLSearchParams(searchParams.toString());
  const trimmedValue = value.trim();

  params.set("page", FIRST_PAGE);

  if (trimmedValue) {
    params.set("search", trimmedValue);
  } else {
    params.delete("search");
  }

  return Object.fromEntries(params.entries());
}
