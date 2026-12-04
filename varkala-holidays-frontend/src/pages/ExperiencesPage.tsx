import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Waves } from "lucide-react";
import { PackageGrid } from "@/components/packages/PackageGrid";
import { PackageSearch } from "@/components/packages/PackageSearch";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { usePackages } from "@/hooks/usePackages";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import { filterAndSortPackages } from "@/utils/filters";
import type { PackageCategoryKey } from "@/types/api";

const EXPERIENCE_TABS: { id: PackageCategoryKey | "all"; label: string }[] = [
  { id: "all", label: "All Experiences" },
  { id: "backwaterExperiences", label: "Backwater & Canoeing" },
  { id: "adventureActivities", label: "Kayaking & Adventure" },
  { id: "varkalaSightseeing", label: "Beaches & Culture" },
  { id: "dayTrips", label: "Nature & Day Escapes" },
];

export const ExperiencesPage: React.FC = () => {
  const { locale } = useLanguage();
  const { items, loading, error, refetch } = usePackages();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<PackageCategoryKey | "all">(
    (searchParams.get("category") as PackageCategoryKey | null) || "all"
  );

  useEffect(() => {
    const paramCat = searchParams.get("category") as PackageCategoryKey | null;
    if (paramCat) setCategory(paramCat);
  }, [searchParams]);

  useSeo({
    title: "Kerala Backwater, Kayaking & Cultural Experiences | Varkala Holidays",
    description:
      "Mangrove kayaking, Golden Island canoeing, backwater cruises, beach experiences, nature trails and cultural tours in Varkala, Kerala.",
    canonicalPath: "/experiences",
  });

  const handleTab = (id: PackageCategoryKey | "all") => {
    setCategory(id);
    if (id === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: id }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    const base = filterAndSortPackages(
      items,
      {
        search,
        category,
        duration: "all",
        priceRange: "all",
        sort: "featured",
      },
      locale
    );
    if (category === "all") {
      // Surface backwater and adventure experiences first
      return [...base].sort((a, b) => {
        const aCats = Array.isArray(a.packageCategory)
          ? a.packageCategory
          : [a.packageCategory];
        const bCats = Array.isArray(b.packageCategory)
          ? b.packageCategory
          : [b.packageCategory];
        const aScore = aCats.some(
          (c) => c === "backwaterExperiences" || c === "adventureActivities"
        )
          ? 0
          : 1;
        const bScore = bCats.some(
          (c) => c === "backwaterExperiences" || c === "adventureActivities"
        )
          ? 0
          : 1;
        return aScore - bScore;
      });
    }
    return base;
  }, [items, search, category, locale]);

  return (
    <div className="bg-cream-paper min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <section className="rounded-3xl bg-[#153E2C] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-lg">
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E3974F]">
              <Waves className="w-4 h-4" />
              Backwaters, Kayaking &amp; Culture
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight">
              Authentic Kerala Experiences
            </h1>
            <p className="text-sm sm:text-base text-[#F2E9D9]/85 leading-relaxed max-w-xl">
              Paddle through serene mangrove forests at sunrise, glide on golden backwaters in
              traditional canoes, and immerse yourself in Kerala’s coastal nature and traditions.
            </p>
          </div>
          <div className="lg:col-span-5 min-h-[240px]">
            <img
              src="/images/nature-backwaters.jpg"
              alt="Kerala backwater canoe and mangrove experiences"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {EXPERIENCE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  category === tab.id
                    ? "bg-[#153E2C] text-white"
                    : "bg-white border border-[#E6DDD0] text-[#1F261F] hover:bg-[#F2E9D9]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="w-full lg:w-80">
            <PackageSearch
              value={search}
              onChange={setSearch}
              placeholder="Search kayaking, canoeing, beaches..."
            />
          </div>
        </div>

        {loading ? (
          <LoadingGrid count={6} />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No experiences found"
            description="Try switching experience categories or clearing your search query."
          />
        ) : (
          <PackageGrid packages={filtered} showDescription />
        )}
      </div>
    </div>
  );
};
