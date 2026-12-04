import React, { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Leaf } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { ValuePropsSection } from "@/components/home/ValuePropsSection";
import { BookRideBanner } from "@/components/home/BookRideBanner";
import { NatureHeritageSection } from "@/components/home/NatureHeritageSection";
import { StaysRetreatsSection } from "@/components/home/StaysRetreatsSection";
import { CustomTripPlanner } from "@/components/home/CustomTripPlanner";
import { PackageGrid } from "@/components/packages/PackageGrid";
import { PackageCategoryFilter } from "@/components/packages/PackageCategoryFilter";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { usePackages } from "@/hooks/usePackages";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import { useScrollTextReveal } from "@/hooks/useTextReveal";
import { sortPackagesByPopularity } from "@/utils/filters";
import type { PackageCategoryKey } from "@/types/api";

export const HomePage: React.FC = () => {
  const { locale, t } = useLanguage();
  const { items, loading, error, refetch } = usePackages();
  const [selectedCategory, setSelectedCategory] = useState<PackageCategoryKey | "all">("all");
  const packagesHeaderRef = useRef<HTMLDivElement>(null);
  useScrollTextReveal(packagesHeaderRef);

  useSeo({
    title: "Varkala Holidays by Villa Lemon | Kerala Day Trips, Sightseeing & Packages",
    description:
      "Handpicked one-day trips, local sightseeing, backwater kayaking, airport pickups, villa stays and yoga retreats in Varkala, Kerala.",
    canonicalPath: "/",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      name: "Varkala Holidays by Villa Lemon",
      url: "https://varkalaholidays.in",
      areaServed: "Varkala, Kerala, India",
      description:
        "Curated day trips, sightseeing, backwater experiences, local rides, villa stays and yoga retreats in Varkala, Kerala.",
    },
  });

  const visiblePackages = useMemo(() => {
    const filtered =
      selectedCategory === "all"
        ? items
        : items.filter((item) => {
            const cats = Array.isArray(item.packageCategory)
              ? item.packageCategory
              : [item.packageCategory];
            return cats.includes(selectedCategory);
          });
    return sortPackagesByPopularity(filtered, locale).slice(0, 6);
  }, [items, selectedCategory, locale]);

  const categoryOptions = useMemo(() => {
    const countFor = (cat: PackageCategoryKey) =>
      items.filter((i) =>
        Array.isArray(i.packageCategory)
          ? i.packageCategory.includes(cat)
          : i.packageCategory === cat
      ).length;

    return [
      { id: "all" as const, label: "All Highlights", count: items.length },
      { id: "dayTrips" as const, label: "Day Trips", count: countFor("dayTrips") },
      {
        id: "varkalaSightseeing" as const,
        label: "Sightseeing",
        count: countFor("varkalaSightseeing"),
      },
      {
        id: "backwaterExperiences" as const,
        label: "Backwater",
        count: countFor("backwaterExperiences"),
      },
      {
        id: "adventureActivities" as const,
        label: "Experiences",
        count: countFor("adventureActivities"),
      },
      { id: "varkalaPackages" as const, label: "Packages", count: countFor("varkalaPackages") },
    ].filter((opt) => opt.id === "all" || opt.count > 0);
  }, [items]);

  return (
    <div className="bg-cream-paper">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Packages Priority Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div ref={packagesHeaderRef} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div data-gsap-text className="flex items-center gap-2.5">
                <Leaf className="w-5 h-5 text-[#B94F28] shrink-0" />
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#153E2C] leading-tight">
                  {t.packages.heading}
                </h2>
              </div>
              <p data-gsap-text className="text-sm sm:text-base text-[#746F62] pl-0 sm:pl-7">
                {t.packages.subtitle}
              </p>
            </div>

            <Link
              to="/packages"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B94F28] hover:text-[#9B3F1E] transition-colors shrink-0"
            >
              <span>{t.packages.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {items.length > 0 && (
            <PackageCategoryFilter
              activeCategory={selectedCategory}
              onChange={setSelectedCategory}
              options={categoryOptions}
            />
          )}

          {loading ? (
            <LoadingGrid count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : visiblePackages.length === 0 ? (
            <EmptyState
              title="No packages found in this category"
              description="Try selecting another category or view all available packages."
              action={
                selectedCategory !== "all" ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className="px-5 py-2.5 rounded-full bg-[#153E2C] text-white text-xs font-semibold cursor-pointer"
                  >
                    Show All Highlights
                  </button>
                ) : undefined
              }
            />
          ) : (
            <PackageGrid packages={visiblePackages} />
          )}
        </div>
      </section>

      {/* 3. Explore Kerala Your Way */}
      <ValuePropsSection />

      {/* 4. Book a Ride with Ease */}
      <BookRideBanner />

      {/* 5. Kerala Nature & Heritage */}
      <NatureHeritageSection />

      {/* 6. Stay Longer, Rejuvenate */}
      <StaysRetreatsSection />

      {/* 7. Plan Your Custom Trip */}
      <CustomTripPlanner />
    </div>
  );
};
