import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { useLanguage } from "@/context/LanguageContext";
import { useScrollTextReveal } from "@/hooks/useTextReveal";
import {
  getAccommodationItems,
  getAccommodationOverviews,
  getPublishedRetreats,
  getYogaPrograms,
} from "@/services/accommodationService";
import { formatINR, loc } from "@/utils/localize";
import type { AccommodationItem, AccommodationOverview, Retreat, YogaProgram } from "@/types/api";

export const StaysRetreatsSection: React.FC = () => {
  const { locale } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  useScrollTextReveal(sectionRef);
  const [stayItem, setStayItem] = useState<AccommodationItem | null>(null);
  const [stayOverview, setStayOverview] = useState<AccommodationOverview | null>(null);
  const [retreat, setRetreat] = useState<Retreat | null>(null);
  const [yogaProgram, setYogaProgram] = useState<YogaProgram | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      getAccommodationItems(),
      getAccommodationOverviews(),
      getPublishedRetreats(),
      getYogaPrograms(),
    ])
      .then(([accItemsRes, accOverRes, retreatsRes, yogaRes]) => {
        if (!active) return;
        if (accItemsRes.status === "fulfilled" && accItemsRes.value.length > 0) {
          setStayItem(accItemsRes.value[0]);
        }
        if (accOverRes.status === "fulfilled" && accOverRes.value.length > 0) {
          setStayOverview(accOverRes.value[0]);
        }
        if (retreatsRes.status === "fulfilled" && retreatsRes.value.length > 0) {
          setRetreat(retreatsRes.value[0]);
        }
        if (yogaRes.status === "fulfilled" && yogaRes.value.length > 0) {
          setYogaProgram(yogaRes.value[0]);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const stayImage = stayItem?.image || stayOverview?.image;
  const stayName =
    (stayItem ? loc(stayItem.title, locale) : "") ||
    (stayOverview ? loc(stayOverview.title, locale) : "") ||
    "Villa Stays";
  const stayDesc =
    (stayItem ? loc(stayItem.shortDescription, locale) : "") ||
    (stayOverview ? loc(stayOverview.description, locale) : "") ||
    "Peaceful and private stays close to Varkala beach.";
  const stayPrice =
    stayItem && !stayItem.hideRate && stayItem.price > 0
      ? `From ${formatINR(stayItem.price)}`
      : stayOverview && !stayOverview.hideRate
      ? loc(stayOverview.price, locale)
      : "";

  const retreatImage = retreat?.heroImage || yogaProgram?.image;
  const retreatName =
    (retreat ? loc(retreat.heroTitle, locale) : "") ||
    (yogaProgram ? loc(yogaProgram.title, locale) : "") ||
    "Yoga Retreats";
  const retreatDesc =
    (retreat ? loc(retreat.shortDescription, locale) : "") ||
    (yogaProgram ? loc(yogaProgram.description, locale) : "") ||
    "Rejuvenate with yoga, Ayurveda & mindful living.";
  const retreatDuration = retreat ? `${retreat.days} Days / ${retreat.nights} Nights` : "";

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 bg-[#F2E9D9]/45 border-t border-[#E6DDD0]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Intro */}
          <div className="lg:col-span-4 space-y-3">
            <h2 data-gsap-text className="font-serif text-3xl sm:text-4xl font-bold text-[#153E2C] leading-tight">
              Stay Longer,
              <span className="block">Rejuvenate</span>
            </h2>
            <p data-gsap-text className="text-sm text-[#746F62] leading-relaxed">
              Extend your Kerala experience with comfortable stays and transformative yoga retreats
              in Varkala.
            </p>
          </div>

          {/* Right Two Promo Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Villa Stays Card */}
            <Link
              to="/stays"
              className="card-elevated rounded-2xl p-3.5 flex flex-col sm:flex-row items-stretch gap-4 group"
            >
              <div className="sm:w-44 aspect-[4/3] sm:aspect-auto sm:min-h-[155px] rounded-xl overflow-hidden bg-[#F2E9D9] shrink-0">
                {loading && !stayImage ? (
                  <div className="w-full h-full animate-pulse bg-[#F2E9D9]" />
                ) : (
                  <ImageWithFallback
                    src={stayImage}
                    alt={stayName}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="flex flex-col justify-between py-1 pr-2 flex-1">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B94F28]">
                    Villa Stays
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#1F261F] mt-0.5 line-clamp-1">
                    {stayName}
                  </h3>
                  <p className="text-xs text-[#746F62] mt-1.5 line-clamp-2 leading-relaxed">
                    {stayDesc}
                  </p>
                </div>
                <div className="pt-3 flex items-center justify-between gap-2">
                  {stayPrice && (
                    <span className="text-xs font-bold text-[#153E2C]">{stayPrice}</span>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B94F28] group-hover:gap-2.5 transition-all ml-auto">
                    Explore Stays <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Yoga Retreats Card */}
            <Link
              to="/yoga-retreats"
              className="card-elevated rounded-2xl p-3.5 flex flex-col sm:flex-row items-stretch gap-4 group"
            >
              <div className="sm:w-44 aspect-[4/3] sm:aspect-auto sm:min-h-[155px] rounded-xl overflow-hidden bg-[#F2E9D9] shrink-0">
                {loading && !retreatImage ? (
                  <div className="w-full h-full animate-pulse bg-[#F2E9D9]" />
                ) : (
                  <ImageWithFallback
                    src={retreatImage}
                    alt={retreatName}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="flex flex-col justify-between py-1 pr-2 flex-1">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B94F28]">
                    Yoga Retreats
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#1F261F] mt-0.5 line-clamp-1">
                    {retreatName}
                  </h3>
                  <p className="text-xs text-[#746F62] mt-1.5 line-clamp-2 leading-relaxed">
                    {retreatDesc}
                  </p>
                </div>
                <div className="pt-3 flex items-center justify-between gap-2">
                  {retreatDuration && (
                    <span className="text-xs font-bold text-[#153E2C]">{retreatDuration}</span>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B94F28] group-hover:gap-2.5 transition-all ml-auto">
                    Explore Retreats <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
