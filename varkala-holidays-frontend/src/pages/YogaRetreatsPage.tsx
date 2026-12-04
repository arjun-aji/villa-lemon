import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Calendar, Clock, Users } from "lucide-react";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import { getPublishedRetreats, getYogaPrograms } from "@/services/accommodationService";
import { formatPrice, loc } from "@/utils/localize";
import type { Retreat, YogaProgram } from "@/types/api";

export const YogaRetreatsPage: React.FC = () => {
  const { locale } = useLanguage();
  const [retreats, setRetreats] = useState<Retreat[]>([]);
  const [programs, setPrograms] = useState<YogaProgram[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = () => {
    setLoading(true);
    setError(null);
    Promise.all([getPublishedRetreats(), getYogaPrograms()])
      .then(([retreatList, programList]) => {
        setRetreats(retreatList);
        setPrograms(programList);
      })
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "Failed to load yoga retreats.")
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  useSeo({
    title: "Yoga & Ayurveda Retreats in Varkala | Varkala Holidays",
    description:
      "Transformative yoga retreats, Ayurveda wellness programs, daily yoga classes and spiritual coastal retreats in Varkala, Kerala.",
    canonicalPath: "/yoga-retreats",
  });

  return (
    <div className="bg-cream-paper min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="space-y-3 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B94F28]">
            Wellness &amp; Mindful Living
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#153E2C] leading-tight">
            Yoga &amp; Ayurveda Retreats
          </h1>
          <p className="text-sm sm:text-base text-[#746F62] leading-relaxed">
            Rejuvenate by the Arabian Sea with multi-day yoga retreats, pranayama, Ayurveda
            therapies and coastal excursions hosted at Villa Lemon.
          </p>
        </header>

        {loading ? (
          <LoadingGrid count={3} />
        ) : error ? (
          <ErrorState message={error} onRetry={loadData} />
        ) : retreats.length === 0 && programs.length === 0 ? (
          <EmptyState
            title="No retreats published right now"
            description="Reach out via our custom trip planner or WhatsApp for upcoming Varkala yoga retreat dates."
          />
        ) : (
          <>
            {retreats.length > 0 && (
              <section className="space-y-6">
                <h2 className="font-serif text-3xl font-bold text-[#153E2C]">
                  Upcoming &amp; Featured Retreats
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {retreats.map((retreat) => {
                    const title = loc(retreat.heroTitle, locale);
                    const desc = loc(retreat.shortDescription, locale);
                    const currency = retreat.advancedPricing?.currency || "INR";
                    return (
                      <Link
                        key={retreat._id}
                        to={`/yoga-retreats/${retreat.slug}`}
                        className="card-elevated rounded-2xl overflow-hidden flex flex-col group"
                      >
                        <div className="relative aspect-[16/10] bg-[#F2E9D9] overflow-hidden">
                          <ImageWithFallback
                            src={retreat.heroImage || retreat.images?.[0]}
                            alt={title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-3 left-3 flex gap-2">
                            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#153E2C]/92 text-white">
                              {retreat.days}D / {retreat.nights}N
                            </span>
                            {retreat.certificate && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#B94F28] text-white">
                                <Award className="w-3 h-3" />
                                Certified
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                          <div>
                            <h3 className="font-serif text-2xl font-bold text-[#1F261F] group-hover:text-[#153E2C]">
                              {title}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#746F62] mt-2 line-clamp-2 leading-relaxed">
                              {desc}
                            </p>
                          </div>

                          <div className="space-y-3 pt-2 border-t border-[#E6DDD0]/60">
                            <div className="flex flex-wrap gap-3 text-xs text-[#746F62]">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-[#153E2C]" />
                                {retreat.days} Days
                              </span>
                              {loc(retreat.groupSize, locale) && (
                                <span className="inline-flex items-center gap-1">
                                  <Users className="w-3.5 h-3.5 text-[#153E2C]" />
                                  {loc(retreat.groupSize, locale)}
                                </span>
                              )}
                              {loc(retreat.yogaLevel, locale) && (
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5 text-[#153E2C]" />
                                  {loc(retreat.yogaLevel, locale)}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center justify-between">
                              {!retreat.hideRate && retreat.price > 0 ? (
                                <span className="text-sm font-bold text-[#B94F28]">
                                  From {formatPrice(retreat.price, currency)}
                                </span>
                              ) : (
                                <span className="text-xs font-semibold text-[#153E2C]">
                                  View Details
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
              </section>
            )}

            {programs.length > 0 && (
              <section className="space-y-6 pt-4">
                <h2 className="font-serif text-3xl font-bold text-[#153E2C]">
                  Yoga Programs at Villa Lemon
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {programs.map((prog) => (
                    <div
                      key={prog._id}
                      className="rounded-2xl bg-white border border-[#E6DDD0] overflow-hidden flex flex-col"
                    >
                      <div className="aspect-[16/10] bg-[#F2E9D9] overflow-hidden">
                        <ImageWithFallback
                          src={prog.image || prog.images?.[0]}
                          alt={loc(prog.title, locale)}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <h3 className="font-serif text-2xl font-bold text-[#153E2C]">
                            {loc(prog.title, locale)}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#746F62] mt-1.5 leading-relaxed">
                            {loc(prog.description, locale)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
};
