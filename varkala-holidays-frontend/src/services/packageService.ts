import { apiGet } from "@/services/api";
import type {
  ApiItemResponse,
  ApiListResponse,
  PackageCategoryKey,
  PackageItem,
  PackageOverview,
} from "@/types/api";

export async function getPackageOverviews(category?: string): Promise<PackageOverview[]> {
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  const res = await apiGet<ApiListResponse<PackageOverview>>(`/api/packages${query}`);
  return Array.isArray(res.data) ? res.data : [];
}

export async function getPackageItems(category?: PackageCategoryKey): Promise<PackageItem[]> {
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  const res = await apiGet<ApiListResponse<PackageItem>>(`/api/packages/items${query}`);
  return Array.isArray(res.data) ? res.data : [];
}

export async function getPackageBySlug(slug: string): Promise<PackageItem | null> {
  if (!slug) return null;
  const res = await apiGet<ApiItemResponse<PackageItem>>(
    `/api/packages/items/${encodeURIComponent(slug)}`
  );
  return res.data ?? null;
}

export async function getRelatedPackages(item: PackageItem, allItems?: PackageItem[]): Promise<PackageItem[]> {
  const pool = allItems && allItems.length > 0 ? allItems : await getPackageItems();
  const explicitSlugs = item.relatedPackages || [];

  if (explicitSlugs.length > 0) {
    const matched = pool.filter(
      (candidate) => candidate.slug !== item.slug && explicitSlugs.includes(candidate.slug)
    );
    if (matched.length > 0) return matched.slice(0, 3);
  }

  const itemCats = Array.isArray(item.packageCategory)
    ? item.packageCategory
    : [item.packageCategory];

  const sameCategory = pool.filter((candidate) => {
    if (candidate.slug === item.slug) return false;
    const candCats = Array.isArray(candidate.packageCategory)
      ? candidate.packageCategory
      : [candidate.packageCategory];
    return candCats.some((c) => itemCats.includes(c));
  });

  if (sameCategory.length >= 3) return sameCategory.slice(0, 3);

  const others = pool.filter(
    (candidate) => candidate.slug !== item.slug && !sameCategory.some((s) => s._id === candidate._id)
  );
  return [...sameCategory, ...others].slice(0, 3);
}
