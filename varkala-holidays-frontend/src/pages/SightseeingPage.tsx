import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Sun } from "lucide-react";
import { PackageGrid } from "@/components/packages/PackageGrid";
import { PackageSearch } from "@/components/packages/PackageSearch";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { usePackages } from "@/hooks/usePackages";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import { filterAndSortPackages, type DurationBucket } from "@/utils/filters";

export const SightseeingPage: React.FC = () => {
  const { locale } = useLanguage();
  const { items, loading, error, refetch } = usePackages("varkalaSightseeing");
  const [search, setSearch] = useState("");
  const [duration, setDuration] = useState<DurationBucket>("all");

  useSeo({
    title: "Varkala Sightseeing Tours | Cliffs, Beaches, Temples & Lakes",
    description:
      "Explore Varkala Cliff, Kappil Beach & Lake, ancient temples, mangrove kayaking and sunset tours with Varkala Holidays.",
    canonicalPath: "/sightseeing",
  });

  const filtered = useMemo(
    () =>
      filterAndSortPackages(
        items,
        {
          search,
          category: "varkalaSightseeing",
          duration,
          priceRange: "all",
          sort: "featured",
        },
        locale
      ),
    [items, search, duration, locale]
  );

  return (
    <div className="bg-cream-paper min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Editorial Hero */}
        <section className="rounded-3xl bg-[#F2E9D9] border border-[#E6DDD0] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B94F28]">
              <Sun className="w-4 h-4" />
              Coastal Cliffs &amp; Heritage
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#153E2C] leading-tight">
              Varkala Sightseeing
            </h1>
            <p className="text-sm sm:text-base text-[#746F62] leading-relaxed max-w-xl">
              From red laterite cliffs and golden sunsets to serene lakes and centuries-old
              temples, discover Varkala with trusted local guides.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-medium text-[#153E2C]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E6DDD0]">
                <MapPin className="w-3.5 h-3.5 text-[#B94F28]" />
                Varkala Cliff, Kappil, Sivagiri &amp; More
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[240px]">
            <img
              src="/images/nature-backwaters.jpg"
              alt="Varkala sightseeing and coastal heritage"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="sm:max-w-md w-full">
            <PackageSearch
              value={search}
              onChange={setSearch}
              placeholder="Search Varkala sightseeing..."
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Sightseeing" },
                { id: "half-day", label: "Half Day" },
                { id: "full-day", label: "Full Day" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setDuration(btn.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  duration === btn.id
                    ? "bg-[#153E2C] text-white"
                    : "bg-white border border-[#E6DDD0] text-[#1F261F]"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <LoadingGrid count={6} />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No sightseeing tours matched your search"
            description="Explore all packages or clear your search filter."
            action={
              <Link
                to="/packages"
                className="inline-block px-5 py-2.5 rounded-full bg-[#B94F28] text-white text-xs font-semibold"
              >
                View All Packages
              </Link>
            }
          />
        ) : (
          <PackageGrid packages={filtered} showDescription />
        )}
      </div>
    </div>
  );
};
