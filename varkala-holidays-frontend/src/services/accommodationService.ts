import { apiGet } from "@/services/api";
import type {
  AccommodationItem,
  AccommodationOverview,
  ApiItemResponse,
  ApiListResponse,
  Retreat,
  Teacher,
  YogaItem,
  YogaProgram,
} from "@/types/api";

export async function getAccommodationOverviews(
  type?: "villa" | "floor" | "room"
): Promise<AccommodationOverview[]> {
  const query = type ? `?type=${encodeURIComponent(type)}` : "";
  const res = await apiGet<ApiListResponse<AccommodationOverview>>(`/api/accommodations${query}`);
  return Array.isArray(res.data) ? res.data : [];
}

export async function getAccommodationItems(
  type?: "villa" | "floor" | "room"
): Promise<AccommodationItem[]> {
  const query = type ? `?type=${encodeURIComponent(type)}` : "";
  const res = await apiGet<ApiListResponse<AccommodationItem>>(
    `/api/accommodations/items${query}`
  );
  return Array.isArray(res.data) ? res.data : [];
}

export async function getAccommodationBySlug(slug: string): Promise<AccommodationItem | null> {
  if (!slug) return null;
  const res = await apiGet<ApiItemResponse<AccommodationItem>>(
    `/api/accommodations/items/${encodeURIComponent(slug)}`
  );
  return res.data ?? null;
}

export async function getPublishedRetreats(): Promise<Retreat[]> {
  const res = await apiGet<ApiListResponse<Retreat>>("/api/retreats?status=published");
  return Array.isArray(res.data) ? res.data : [];
}

export async function getRetreatBySlug(slug: string): Promise<Retreat | null> {
  if (!slug) return null;
  const res = await apiGet<ApiItemResponse<Retreat>>(
    `/api/retreats/${encodeURIComponent(slug)}`
  );
  return res.data ?? null;
}

export async function getYogaPrograms(): Promise<YogaProgram[]> {
  const res = await apiGet<ApiListResponse<YogaProgram>>("/api/yoga/programs");
  return Array.isArray(res.data) ? res.data : [];
}

export async function getYogaItems(type?: string): Promise<YogaItem[]> {
  const query = type ? `?type=${encodeURIComponent(type)}` : "";
  const res = await apiGet<ApiListResponse<YogaItem>>(`/api/yoga/items${query}`);
  return Array.isArray(res.data) ? res.data : [];
}

export async function getYogaTeachers(): Promise<Teacher[]> {
  const res = await apiGet<ApiListResponse<Teacher>>("/api/yoga/teachers");
  return Array.isArray(res.data) ? res.data : [];
}
