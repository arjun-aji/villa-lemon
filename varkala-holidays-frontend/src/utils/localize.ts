import type { LocalizedText, PackageCategoryKey, SupportedLocale } from "@/types/api";

export function loc(
  field: LocalizedText | string | undefined | null,
  locale: SupportedLocale = "en"
): string {
  if (!field) return "";
  if (typeof field === "string") return field;
  return field[locale] || field.en || field.de || field.fr || field.ru || "";
}

export function formatINR(amount?: number | null): string {
  if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
    return "On Request";
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatPrice(amount?: number | null, currency = "INR"): string {
  if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
    return "On Request";
  }
  if (currency.toUpperCase() === "USD") {
    return `$${amount.toLocaleString("en-US")}`;
  }
  if (currency.toUpperCase() === "EUR") {
    return `€${amount.toLocaleString("en-US")}`;
  }
  return formatINR(amount);
}

const CATEGORY_LABELS: Record<PackageCategoryKey | string, { en: string; short: string }> = {
  dayTrips: { en: "Day Trip", short: "Day Trip" },
  varkalaSightseeing: { en: "Sightseeing", short: "Sightseeing" },
  backwaterExperiences: { en: "Backwater", short: "Backwater" },
  adventureActivities: { en: "Experience", short: "Experience" },
  varkalaPackages: { en: "Holiday Package", short: "Package" },
};

export function getCategoryLabel(
  category: PackageCategoryKey | PackageCategoryKey[] | string | undefined,
  short = true
): string {
  const key = Array.isArray(category) ? category[0] : category;
  if (!key) return "Experience";
  const found = CATEGORY_LABELS[key];
  if (found) return short ? found.short : found.en;
  return key.replace(/([A-Z])/g, " $1").trim();
}

export function getPrimaryCategory(
  category: PackageCategoryKey | PackageCategoryKey[] | undefined
): PackageCategoryKey {
  if (Array.isArray(category)) return category[0] || "varkalaSightseeing";
  return category || "varkalaSightseeing";
}
