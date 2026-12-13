export const CURRENCY_LABELS = {
  en: "EGP",
  ar: "ج.م",
} as const;

type CurrencyLocale = keyof typeof CURRENCY_LABELS;

const numberFormatters = new Map<string, Intl.NumberFormat>();

export function formatCurrency(value: number, locale: string): string {
  const currencyLocale: CurrencyLocale = locale.startsWith("ar") ? "ar" : "en";
  const intlLocale =
    currencyLocale === "ar" ? "ar-EG-u-nu-latn" : "en-EG-u-nu-latn";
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

  return `${formatter.format(value)} ${CURRENCY_LABELS[currencyLocale]}`;
}
