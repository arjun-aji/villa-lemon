import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bath, BedDouble, MapPin, Users } from "lucide-react";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import { getAccommodationItems } from "@/services/accommodationService";
import { formatINR, loc } from "@/utils/localize";
import type { AccommodationItem } from "@/types/api";

export const StaysPage: React.FC = () => {
  const { locale } = useLanguage();
  const [items, setItems] = useState<AccommodationItem[]>([]);
  const [filterType, setFilterType] = useState<"all" | "villa" | "floor" | "room">("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStays = () => {
    setLoading(true);
    setError(null);
    getAccommodationItems()
      .then(setItems)
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "Failed to load stays.")
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchStays();
  }, []);

  useSeo({
    title: "Villa Stays & Private Rooms in Varkala | Varkala Holidays",
    description:
      "Peaceful private villas, terrace floors and garden rooms at Villa Lemon near Varkala Beach, Kerala.",
    canonicalPath: "/stays",
  });

  const filtered = useMemo(() => {
    if (filterType === "all") return items;
    return items.filter((item) => item.accommodationType === filterType);
  }, [items, filterType]);

  return (
    <div className="bg-cream-paper min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-3 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B94F28]">
            Villa Lemon Accommodations
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#153E2C] leading-tight">
            Villa Stays &amp; Retreats
          </h1>
          <p className="text-sm sm:text-base text-[#746F62] leading-relaxed">
            Pair your Varkala day trips with serene private villas, spacious family floors, and
            calm rooms moments from the cliff and beach.
          </p>
        </header>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: "All Stays" },
              { id: "villa", label: "Entire Villas" },
              { id: "floor", label: "Private Floors" },
              { id: "room", label: "Individual Rooms" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                filterType === tab.id
                  ? "bg-[#153E2C] text-white"
                  : "bg-white border border-[#E6DDD0] text-[#1F261F] hover:bg-[#F2E9D9]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingGrid count={6} />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchStays} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No stays available in this category"
            description="Select All Stays or reach out to our Villa Lemon team for custom stay options."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((stay) => {
              const title = loc(stay.title, locale);
              const shortDesc = loc(stay.shortDescription, locale);
              const location = loc(stay.location, locale);
              const pricePeriod = loc(stay.pricePeriod, locale);
              return (
                <Link
                  key={stay._id}
                  to={`/stays/${stay.slug}`}
                  className="card-elevated rounded-2xl overflow-hidden flex flex-col group"
                >
                  <div className="relative aspect-[16/10] bg-[#F2E9D9] overflow-hidden">
                    <ImageWithFallback
                      src={stay.image || stay.images?.[0]}
                      alt={title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide bg-[#153E2C]/92 text-white">
                      {stay.accommodationType}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-2xl font-bold text-[#1F261F] group-hover:text-[#153E2C]">
                        {title}
                      </h2>
                      {location && (
                        <p className="inline-flex items-center gap-1 text-xs text-[#746F62] mt-1">
                          <MapPin className="w-3.5 h-3.5 text-[#B94F28]" />
                          {location}
                        </p>
                      )}
                      <p className="text-xs sm:text-sm text-[#746F62] mt-2 line-clamp-2 leading-relaxed">
                        {shortDesc}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-[#E6DDD0]/60">
                      <div className="flex items-center gap-4 text-xs text-[#746F62]">
                        <span className="inline-flex items-center gap-1">
                          <BedDouble className="w-3.5 h-3.5 text-[#153E2C]" />
                          {stay.bedrooms} Bed
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Bath className="w-3.5 h-3.5 text-[#153E2C]" />
                          {stay.bathrooms} Bath
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-[#153E2C]" />
                          {stay.guests} Guests
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        {!stay.hideRate && stay.price > 0 ? (
                          <span className="text-sm font-bold text-[#B94F28]">
                            From {formatINR(stay.price)}{" "}
                            {pricePeriod && (
                              <span className="text-xs font-normal text-[#746F62]">
                                / {pricePeriod}
                              </span>
                            )}
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-[#153E2C]">
                            Rates on enquiry
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B94F28]">
                          Explore <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
