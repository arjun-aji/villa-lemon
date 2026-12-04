import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { PackageGrid } from "@/components/packages/PackageGrid";
import {
  PackageCategoryFilter,
  DEFAULT_CATEGORY_OPTIONS,
} from "@/components/packages/PackageCategoryFilter";
import { PackageSearch } from "@/components/packages/PackageSearch";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { usePackages } from "@/hooks/usePackages";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import {
  filterAndSortPackages,
  sortPackagesByPopularity,
  type DurationBucket,
  type PackageSortOption,
  type PriceRangeBucket,
} from "@/utils/filters";
import type { PackageCategoryKey } from "@/types/api";

export const PackagesPage: React.FC = () => {
  const { locale } = useLanguage();
  const { items, loading, error, refetch } = usePackages();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = (searchParams.get("category") as PackageCategoryKey | null) || "all";
  const [category, setCategory] = useState<PackageCategoryKey | "all">(initialCat);
  const [search, setSearch] = useState("");
  const [duration, setDuration] = useState<DurationBucket>("all");
  const [priceRange, setPriceRange] = useState<PriceRangeBucket>("all");
  const [sort, setSort] = useState<PackageSortOption>("featured");

  useEffect(() => {
    const paramCat = searchParams.get("category") as PackageCategoryKey | null;
    if (paramCat && paramCat !== category) {
      setCategory(paramCat);
    }
  }, [searchParams, category]);

  useSeo({
    title: "Varkala Tour Packages & Day Trips | Varkala Holidays",
    description:
      "Browse all Varkala holiday packages, Kerala day trips, sightseeing tours, backwater kayaking and temple trails.",
    canonicalPath: "/packages",
  });

  const handleCategoryChange = (next: PackageCategoryKey | "all") => {
    setCategory(next);
    if (next === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: next }, { replace: true });
    }
  };

  const categoryOptions = useMemo(() => {
    return DEFAULT_CATEGORY_OPTIONS.map((opt) => ({
      ...opt,
      count:
        opt.id === "all"
          ? items.length
          : items.filter((item) =>
              Array.isArray(item.packageCategory)
                ? item.packageCategory.includes(opt.id as PackageCategoryKey)
                : item.packageCategory === opt.id
            ).length,
    }));
  }, [items]);

  const filteredItems = useMemo(
    () =>
      filterAndSortPackages(
        items,
        { search, category, duration, priceRange, sort },
        locale
      ),
    [items, search, category, duration, priceRange, sort, locale]
  );

  const featuredPackages = useMemo(
    () =>
      sortPackagesByPopularity(
        items.filter((item) => Boolean(locBadge(item.badgeText))),
        locale
      ).slice(0, 3),
    [items, locale]
  );

  function locBadge(b?: { en?: string }) {
    return b?.en?.trim() || "";
  }

  const resetFilters = () => {
    setSearch("");
    handleCategoryChange("all");
    setDuration("all");
    setPriceRange("all");
    setSort("featured");
  };

  return (
    <div className="bg-cream-paper min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Page Header */}
        <header className="space-y-3 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B94F28]">
            Explore Kerala from Varkala
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#153E2C] leading-tight">
            Packages, Day Trips &amp; Experiences
          </h1>
          <p className="text-sm sm:text-base text-[#746F62] leading-relaxed">
            Discover curated Varkala sightseeing tours, Kerala backwater excursions, Jatayu day
            trips and multi-day holiday packages.
          </p>
        </header>

        {/* Featured Highlight Row (only when showing unfiltered & items have badges) */}
        {!loading && !error && featuredPackages.length > 0 && category === "all" && !search && (
          <section className="rounded-3xl bg-[#F2E9D9]/65 border border-[#E6DDD0] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B94F28]">
              <Sparkles className="w-4 h-4" />
              Featured Packages
            </div>
            <PackageGrid packages={featuredPackages} showDescription />
          </section>
        )}

        {/* Filter & Search Bar */}
        <section className="rounded-3xl bg-white border border-[#E6DDD0] p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5">
              <PackageSearch value={search} onChange={setSearch} />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value as DurationBucket)}
                aria-label="Filter by duration"
                className="rounded-full bg-[#FBF5EA] border border-[#E6DDD0] px-4 py-2.5 text-xs sm:text-sm text-[#1F261F] focus:outline-none focus:border-[#153E2C]"
              >
                <option value="all">All Durations</option>
                <option value="half-day">Half Day (3-5 hrs)</option>
                <option value="full-day">Full Day</option>
                <option value="multi-day">Multi-Day Packages</option>
              </select>

              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRangeBucket)}
                aria-label="Filter by price range"
                className="rounded-full bg-[#FBF5EA] border border-[#E6DDD0] px-4 py-2.5 text-xs sm:text-sm text-[#1F261F] focus:outline-none focus:border-[#153E2C]"
              >
                <option value="all">Any Price</option>
                <option value="under-2000">Under ₹2,000</option>
                <option value="2000-5000">₹2,000 – ₹5,000</option>
                <option value="5000-plus">₹5,000+</option>
              </select>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as PackageSortOption)}
                aria-label="Sort packages"
                className="rounded-full bg-[#FBF5EA] border border-[#E6DDD0] px-4 py-2.5 text-xs sm:text-sm text-[#1F261F] focus:outline-none focus:border-[#153E2C]"
              >
                <option value="featured">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="title-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          <PackageCategoryFilter
            activeCategory={category}
            onChange={handleCategoryChange}
            options={categoryOptions}
          />
        </section>

        {/* Results */}
        <section className="space-y-4">
          {!loading && !error && (
            <div className="flex items-center justify-between text-xs text-[#746F62]">
              <span>
                Showing <strong className="text-[#1F261F]">{filteredItems.length}</strong>{" "}
                {filteredItems.length === 1 ? "package" : "packages"}
              </span>
              {(search || category !== "all" || duration !== "all" || priceRange !== "all") && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[#B94F28] font-semibold hover:underline cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          )}

          {loading ? (
            <LoadingGrid count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : filteredItems.length === 0 ? (
            <EmptyState
              title="No matching packages found"
              description="Try clearing your search or broadening the category, duration, or price filters."
              action={
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded-full bg-[#153E2C] text-white text-xs font-semibold cursor-pointer"
                >
                  Reset All Filters
                </button>
              }
            />
          ) : (
            <PackageGrid packages={filteredItems} showDescription />
          )}
        </section>
      </div>
    </div>
  );
};
