import type { PackageCategoryKey, PackageItem, SupportedLocale } from "@/types/api";
import { loc } from "@/utils/localize";

export type DurationBucket = "all" | "half-day" | "full-day" | "multi-day";
export type PriceRangeBucket = "all" | "under-2000" | "2000-5000" | "5000-plus";
export type PackageSortOption = "featured" | "price-asc" | "price-desc" | "title-asc";

export interface PackageFilterState {
  search: string;
  category: PackageCategoryKey | "all";
  duration: DurationBucket;
  priceRange: PriceRangeBucket;
  sort: PackageSortOption;
}

export function getPopularityRank(pkg: PackageItem, locale: SupportedLocale = "en"): number {
  const badge = (loc(pkg.badgeText, locale) || loc(pkg.badgeText, "en") || "").trim().toLowerCase();
  if (!badge) return 3;
  if (badge.includes("most popular")) return 0;
  if (badge.includes("popular")) return 1;
  return 2;
}

export function sortPackagesByPopularity(
  items: PackageItem[],
  locale: SupportedLocale = "en"
): PackageItem[] {
  return [...items].sort((a, b) => {
    const rankDiff = getPopularityRank(a, locale) - getPopularityRank(b, locale);
    if (rankDiff !== 0) return rankDiff;
    return (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
  });
}

export function inferDurationBucket(durationText: string, hasMultipleDays?: boolean): DurationBucket {
  if (hasMultipleDays) return "multi-day";
  const lower = durationText.toLowerCase();
  if (
    lower.includes("night") ||
    lower.includes("2 day") ||
    lower.includes("3 day") ||
    lower.includes("multi")
  ) {
    return "multi-day";
  }
  if (
    lower.includes("half") ||
    lower.includes("2-3") ||
    lower.includes("3-4") ||
    lower.includes("4-5") ||
    lower.includes("2 hr") ||
    lower.includes("3 hr") ||
    lower.includes("4 hr") ||
    lower.includes("5 hr")
  ) {
    return "half-day";
  }
  return "full-day";
}

export function filterAndSortPackages(
  items: PackageItem[],
  filters: PackageFilterState,
  locale: SupportedLocale = "en"
): PackageItem[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = items.filter((item) => {
    const categories = Array.isArray(item.packageCategory)
      ? item.packageCategory
      : [item.packageCategory];

    if (filters.category !== "all" && !categories.includes(filters.category)) {
      return false;
    }

    if (query) {
      const title = loc(item.title, locale).toLowerCase();
      const shortDesc = loc(item.shortDescription, locale).toLowerCase();
      const tagline = loc(item.tagline, locale).toLowerCase();
      const location = loc(item.location, locale).toLowerCase();
      const matches =
        title.includes(query) ||
        shortDesc.includes(query) ||
        tagline.includes(query) ||
        location.includes(query);
      if (!matches) return false;
    }

    if (filters.duration !== "all") {
      const bucket = inferDurationBucket(loc(item.duration, "en"), item.hasMultipleDays);
      if (bucket !== filters.duration) return false;
    }

    if (filters.priceRange !== "all") {
      const price = Number(item.price || 0);
      if (filters.priceRange === "under-2000" && (price <= 0 || price >= 2000)) return false;
      if (filters.priceRange === "2000-5000" && (price < 2000 || price > 5000)) return false;
      if (filters.priceRange === "5000-plus" && price <= 5000) return false;
    }

    return true;
  });

  if (filters.sort === "featured") {
    return sortPackagesByPopularity(filtered, locale);
  }

  return [...filtered].sort((a, b) => {
    if (filters.sort === "price-asc") {
      return (a.price || Number.MAX_SAFE_INTEGER) - (b.price || Number.MAX_SAFE_INTEGER);
    }
    if (filters.sort === "price-desc") {
      return (b.price || 0) - (a.price || 0);
    }
    if (filters.sort === "title-asc") {
      return loc(a.title, locale).localeCompare(loc(b.title, locale));
    }
    return (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
  });
}
