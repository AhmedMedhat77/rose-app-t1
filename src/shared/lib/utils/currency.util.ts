const numberFormatters = new Map<string, Intl.NumberFormat>();

export function formatCurrency(
  value: number,
  locale: string,
  currency: string,
): string {
  const isArabic = locale.startsWith("ar");
  const intlLocale = isArabic ? "ar-EG-u-nu-latn" : "en-EG-u-nu-latn";
  const useGrouping = Math.abs(value) >= 10_000;
  const maximumFractionDigits = Number.isInteger(value) ? 0 : 2;
  const formatterKey = `${intlLocale}:${useGrouping}:${maximumFractionDigits}`;
  let formatter = numberFormatters.get(formatterKey);

  if (!formatter) {
    formatter = new Intl.NumberFormat(intlLocale, {
      maximumFractionDigits,
      minimumFractionDigits: 0,
      numberingSystem: "latn",
      useGrouping,
    });
    numberFormatters.set(formatterKey, formatter);
  }

  return `${formatter.format(value)} ${currency}`;
}
