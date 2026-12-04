import { apiGet } from "@/services/api";
import { DEFAULT_CONTACT } from "@/config/env";
import type {
  ApiItemResponse,
  ApiListResponse,
  ContactConfig,
  GalleryItem,
  HomepageData,
} from "@/types/api";

export const FALLBACK_PACKAGE_IMAGE = "/images/hero-varkala.jpg";
export const FALLBACK_BACKWATER_IMAGE = "/images/nature-backwaters.jpg";
export const FALLBACK_RIDE_IMAGE = "/images/book-ride-kerala.jpg";

export function resolveMediaUrl(url?: string | null, fallback = FALLBACK_PACKAGE_IMAGE): string {
  if (!url || typeof url !== "string" || url.trim().length === 0) {
    return fallback;
  }
  const trimmed = url.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("/")) {
    return trimmed;
  }
  return fallback;
}

export function getGalleryArray(
  primary?: string,
  list?: string[],
  fallback = FALLBACK_PACKAGE_IMAGE
): string[] {
  const merged = [primary, ...(list || [])].filter(
    (item): item is string => typeof item === "string" && item.trim().length > 0
  );
  const unique = Array.from(new Set(merged));
  return unique.length > 0 ? unique : [fallback];
}

export async function getHomepageConfig(): Promise<HomepageData | null> {
  try {
    const res = await apiGet<ApiItemResponse<HomepageData>>("/api/homepage");
    return res.data ?? null;
  } catch {
    return null;
  }
}

export async function getContactConfig(): Promise<ContactConfig> {
  const homepage = await getHomepageConfig();
  const c = homepage?.contact;
  return {
    phone: c?.phone || DEFAULT_CONTACT.phone,
    whatsapp: c?.whatsapp || DEFAULT_CONTACT.whatsapp,
    email: c?.email || DEFAULT_CONTACT.email,
    address: c?.address || DEFAULT_CONTACT.address,
    receptionHours: c?.receptionHours || DEFAULT_CONTACT.receptionHours,
    googleMapsLink: c?.googleMapsLink || DEFAULT_CONTACT.googleMapsLink,
  };
}

export async function getGalleryItems(category?: string): Promise<GalleryItem[]> {
  const query = category && category !== "all" ? `?category=${encodeURIComponent(category)}` : "";
  const res = await apiGet<ApiListResponse<GalleryItem>>(`/api/gallery${query}`);
  return Array.isArray(res.data) ? res.data : [];
}
