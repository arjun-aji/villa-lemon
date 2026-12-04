import { getPackageItems, getPackageOverviews } from "@/services/packageService";
import type { PackageCategoryKey, PackageItem, PackageOverview } from "@/types/api";

export const EXPERIENCE_CATEGORIES: PackageCategoryKey[] = [
  "backwaterExperiences",
  "adventureActivities",
  "varkalaSightseeing",
  "dayTrips",
];

export async function getDayTrips(): Promise<PackageItem[]> {
  return getPackageItems("dayTrips");
}

export async function getSightseeingTrips(): Promise<PackageItem[]> {
  return getPackageItems("varkalaSightseeing");
}

export async function getBackwaterTrips(): Promise<PackageItem[]> {
  return getPackageItems("backwaterExperiences");
}

export async function getAdventureTrips(): Promise<PackageItem[]> {
  return getPackageItems("adventureActivities");
}

export async function getHolidayPackages(): Promise<PackageItem[]> {
  return getPackageItems("varkalaPackages");
}

export async function getAllExperiences(): Promise<{
  items: PackageItem[];
  categories: PackageOverview[];
}> {
  const [items, categories] = await Promise.all([
    getPackageItems(),
    getPackageOverviews(),
  ]);

  // Prioritize experience-oriented categories (backwater, adventure, sightseeing, day trips)
  const sorted = [...items].sort((a, b) => {
    const aCats = Array.isArray(a.packageCategory) ? a.packageCategory : [a.packageCategory];
    const bCats = Array.isArray(b.packageCategory) ? b.packageCategory : [b.packageCategory];
    const aIsExp = aCats.some((c) => c === "backwaterExperiences" || c === "adventureActivities");
    const bIsExp = bCats.some((c) => c === "backwaterExperiences" || c === "adventureActivities");
    if (aIsExp !== bIsExp) return aIsExp ? -1 : 1;
    return (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
  });

  return { items: sorted, categories };
}
