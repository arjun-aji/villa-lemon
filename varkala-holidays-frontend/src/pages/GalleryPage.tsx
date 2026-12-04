import React, { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import { getGalleryItems } from "@/services/mediaService";
import { loc } from "@/utils/localize";
import type { GalleryItem } from "@/types/api";

const CATEGORIES = [
  { id: "all", label: "All Photos" },
  { id: "experiences-tours", label: "Experiences & Tours" },
  { id: "nature-surroundings", label: "Nature & Surroundings" },
  { id: "events-culture", label: "Culture & Heritage" },
  { id: "villa-accommodation", label: "Villa Stays" },
  { id: "yoga-wellness", label: "Yoga & Wellness" },
  { id: "food-dining", label: "Food & Dining" },
];

export const GalleryPage: React.FC = () => {
  const { locale } = useLanguage();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [activeCat, setActiveCat] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const fetchGallery = () => {
    setLoading(true);
    setError(null);
    getGalleryItems()
      .then(setItems)
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "Failed to load gallery.")
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  useSeo({
    title: "Varkala & Kerala Travel Gallery | Varkala Holidays",
    description:
      "Photography from Varkala cliffs, Kerala backwaters, mangrove kayaking, yoga retreats and Villa Lemon stays.",
    canonicalPath: "/gallery",
  });

  const filtered = useMemo(() => {
    if (activeCat === "all") return items;
    return items.filter((item) => item.category === activeCat);
  }, [items, activeCat]);

  return (
    <div className="bg-cream-paper min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="space-y-2 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B94F28]">
            Moments Across Kerala
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#153E2C]">
            Travel &amp; Destination Gallery
          </h1>
          <p className="text-sm sm:text-base text-[#746F62]">
            Explore real moments from our tours, backwaters, coastal cliffs, yoga sessions and
            properties.
          </p>
        </header>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                activeCat === cat.id
                  ? "bg-[#153E2C] text-white"
                  : "bg-white border border-[#E6DDD0] text-[#1F261F] hover:bg-[#F2E9D9]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingGrid count={6} />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchGallery} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No photos in this category yet"
            description="Try viewing All Photos to see our full Kerala travel collection."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => {
              const caption = loc(item.caption, locale) || "Varkala Holidays Kerala";
              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#F2E9D9] border border-[#E6DDD0] text-left cursor-pointer"
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0C2D20]/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-xs font-medium">{caption}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#0C2D20]/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white text-[#153E2C] flex items-center justify-center cursor-pointer"
            aria-label="Close photo"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-4xl space-y-3 text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={selected.image}
              alt={loc(selected.caption, locale) || "Varkala photo"}
              className="max-h-[82vh] rounded-2xl object-contain mx-auto"
            />
            {loc(selected.caption, locale) && (
              <p className="text-sm text-[#FBF5EA]">{loc(selected.caption, locale)}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
