import { useState, useEffect, useCallback } from "react";
import { getPackageItems, getPackageOverviews } from "@/services/packageService";
import type { PackageCategoryKey, PackageItem, PackageOverview } from "@/types/api";

interface UsePackagesState {
  items: PackageItem[];
  overviews: PackageOverview[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function usePackages(category?: PackageCategoryKey): UsePackagesState {
  const [items, setItems] = useState<PackageItem[]>([]);
  const [overviews, setOverviews] = useState<PackageOverview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const refetch = useCallback(() => setReloadToken((c) => c + 1), []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([getPackageItems(category), getPackageOverviews()])
      .then(([pkgItems, pkgOverviews]) => {
        if (!active) return;
        setItems(pkgItems);
        setOverviews(pkgOverviews);
      })
      .catch((err: unknown) => {
        if (!active) return;
        const msg = err instanceof Error ? err.message : "Failed to load packages.";
        setError(msg);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [category, reloadToken]);

  return { items, overviews, loading, error, refetch };
}
