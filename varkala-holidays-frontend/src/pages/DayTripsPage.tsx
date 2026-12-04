import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Compass, Sparkles } from "lucide-react";
import { PackageGrid } from "@/components/packages/PackageGrid";
import { PackageSearch } from "@/components/packages/PackageSearch";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { usePackages } from "@/hooks/usePackages";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import { filterAndSortPackages, type DurationBucket } from "@/utils/filters";
import { loc } from "@/utils/localize";

export const DayTripsPage: React.FC = () => {
  const { locale } = useLanguage();
  const { items, loading, error, refetch } = usePackages("dayTrips");
  const [search, setSearch] = useState("");
  const [duration, setDuration] = useState<DurationBucket>("all");

  useSeo({
    title: "Varkala Day Trips & Excursions | Jatayu, Munroe Island & More",
    description:
      "Curated Kerala day trips from Varkala including Jatayu Earth Center, Munroe Island, Ponmudi hills, Kappil lake and houseboat excursions.",
    canonicalPath: "/day-trips",
  });

  const filtered = useMemo(
    () =>
      filterAndSortPackages(
        items,
        {
          search,
          category: "dayTrips",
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
        {/* Banner Header */}
        <section className="rounded-3xl bg-[#153E2C] text-[#FBF5EA] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-lg">
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E3974F]">
              <Compass className="w-4 h-4" />
              One-Day Kerala Escapes
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight">
              Varkala Day Trips
            </h1>
            <p className="text-sm sm:text-base text-[#F2E9D9]/85 leading-relaxed max-w-xl">
              Explore Southern Kerala’s hills, backwaters, temples, and coastal landmarks in comfort
              and return to Varkala by evening.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12">
                <Clock className="w-3.5 h-3.5 text-[#E3974F]" />
                Half &amp; Full Day Options
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12">
                <Sparkles className="w-3.5 h-3.5 text-[#E3974F]" />
                Private Pickup &amp; Drop-off
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[240px] relative">
            <img
              src="/images/hero-varkala.jpg"
              alt="Day trips from Varkala, Kerala"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="sm:max-w-md w-full">
            <PackageSearch value={search} onChange={setSearch} placeholder="Search day trips..." />
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Trips" },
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

        {/* Highlights & Grid */}
        {loading ? (
          <LoadingGrid count={6} />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No day trips matched your filter"
            description="Browse all available packages or reset your filter criteria."
            action={
              <Link
                to="/packages"
                className="inline-block px-5 py-2.5 rounded-full bg-[#B94F28] text-white text-xs font-semibold"
              >
                Browse All Packages
              </Link>
            }
          />
        ) : (
          <div className="space-y-8">
            <PackageGrid packages={filtered} showDescription />

            {/* Highlight summary chips from live trips */}
            <div className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-[#153E2C] mb-4">
                Included Highlights Across Day Trips
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.slice(0, 6).map((trip) => (
                  <Link
                    key={trip._id}
                    to={`/packages/${trip.slug}`}
                    className="rounded-2xl bg-[#FBF5EA] border border-[#E6DDD0]/80 p-4 hover:border-[#B94F28]/40 transition-colors"
                  >
                    <h3 className="font-serif text-xl font-bold text-[#153E2C]">
                      {loc(trip.title, locale)}
                    </h3>
                    <p className="text-xs text-[#746F62] mt-1 line-clamp-2">
                      {loc(trip.shortDescription, locale)}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
