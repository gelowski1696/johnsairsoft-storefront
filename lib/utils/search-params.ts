type SearchParamValue = string | string[] | undefined;

export function getSearchParamString(value: SearchParamValue): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export function getSearchParamArray(value: SearchParamValue): string[] {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  return value ? [value] : [];
}

export function getPositiveIntParam(
  value: SearchParamValue,
  fallback = 1
): number {
  const parsedValue = Number.parseInt(getSearchParamString(value), 10);

  return Number.isFinite(parsedValue) && parsedValue > 0 ? parsedValue : fallback;
}

export function buildHref(
  pathname: string,
  params: Record<string, string | string[] | number | undefined>
): string {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === "") {
      continue;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        if (item) {
          searchParams.append(key, item);
        }
      }
      continue;
    }

    searchParams.set(key, String(value));
  }

  const queryString = searchParams.toString();

  return queryString ? `${pathname}?${queryString}` : pathname;
}
