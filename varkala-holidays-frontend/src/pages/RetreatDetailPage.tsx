import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Clock, MapPin, MessageCircle, Sparkles, X } from "lucide-react";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { useLanguage } from "@/context/LanguageContext";
import { useBooking } from "@/context/BookingContext";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { useSeo } from "@/hooks/useSeo";
import { getRetreatBySlug } from "@/services/accommodationService";
import { buildWhatsAppUrl } from "@/services/bookingService";
import { formatPrice, loc } from "@/utils/localize";
import type { Retreat } from "@/types/api";

export const RetreatDetailPage: React.FC = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const { locale } = useLanguage();
  const { openBooking } = useBooking();
  const { contact } = useSiteConfig();

  const [retreat, setRetreat] = useState<Retreat | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
    getRetreatBySlug(slug)
      .then((data) => {
        if (active) setRetreat(data);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Failed to load retreat.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const title = retreat ? loc(retreat.heroTitle, locale) : "Yoga Retreat";
  useSeo({
    title: `${title} | Varkala Holidays`,
    description: retreat
      ? loc(retreat.shortDescription, locale)
      : "Yoga and wellness retreat in Varkala, Kerala.",
    canonicalPath: `/yoga-retreats/${slug}`,
    ogImage: retreat?.heroImage,
  });

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <LoadingGrid count={3} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <ErrorState message={error} />
      </div>
    );
  }

  if (!retreat) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="Retreat Not Found"
          description="View all upcoming Varkala yoga and wellness retreats."
          action={
            <Link
              to="/yoga-retreats"
              className="inline-block px-5 py-2.5 rounded-full bg-[#153E2C] text-white text-xs font-semibold"
            >
              View All Retreats
            </Link>
          }
        />
      </div>
    );
  }

  const currency = retreat.advancedPricing?.currency || "INR";
  const inclusions = (retreat.inclusions || []).map((i) => loc(i, locale)).filter(Boolean);
  const exclusions = (retreat.exclusions || []).map((e) => loc(e, locale)).filter(Boolean);
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsapp,
    `Hello Varkala Holidays! I'd like to enquire about the retreat: ${title}`
  );

  return (
    <article className="bg-cream-paper min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Link
            to="/yoga-retreats"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#153E2C] hover:text-[#B94F28]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Yoga Retreats
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-3xl overflow-hidden aspect-[16/10] bg-[#F2E9D9] border border-[#E6DDD0]">
              <ImageWithFallback
                src={retreat.heroImage || retreat.images?.[0]}
                alt={title}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[#153E2C] text-white text-xs font-semibold">
                {retreat.days} Days / {retreat.nights} Nights
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#153E2C]">{title}</h1>
              {loc(retreat.tagline, locale) && (
                <p className="text-base text-[#746F62]">{loc(retreat.tagline, locale)}</p>
              )}
            </div>

            <section className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-3xl font-bold text-[#153E2C]">Retreat Overview</h2>
              <p className="text-sm sm:text-base text-[#1F261F] leading-relaxed whitespace-pre-line">
                {loc(retreat.retreatOverview, locale) ||
                  loc(retreat.fullDescription, locale) ||
                  loc(retreat.shortDescription, locale)}
              </p>
            </section>

            {(retreat.highlights?.length || 0) > 0 && (
              <section className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-bold text-[#153E2C] mb-4">Highlights</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {retreat.highlights.map((h, idx) => (
                    <div key={idx} className="rounded-2xl bg-[#FBF5EA] p-4 flex items-start gap-3">
                      <Sparkles className="w-4 h-4 text-[#B94F28] shrink-0 mt-1" />
                      <div>
                        <div className="text-sm font-semibold text-[#1F261F]">
                          {loc(h.title, locale)}
                        </div>
                        {loc(h.description, locale) && (
                          <div className="text-xs text-[#746F62] mt-0.5">
                            {loc(h.description, locale)}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(retreat.dailySchedule?.length || 0) > 0 && (
              <section className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-[#153E2C]">Daily Schedule</h2>
                <div className="divide-y divide-[#E6DDD0]">
                  {retreat.dailySchedule.map((item, idx) => (
                    <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                      <span className="text-xs font-semibold text-[#B94F28] w-28 shrink-0">
                        {item.time}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#1F261F]">
                          {loc(item.activity, locale)}
                        </div>
                        {loc(item.description, locale) && (
                          <div className="text-xs text-[#746F62]">
                            {loc(item.description, locale)}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(inclusions.length > 0 || exclusions.length > 0) && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {inclusions.length > 0 && (
                  <div className="rounded-3xl bg-white border border-[#E6DDD0] p-6">
                    <h3 className="font-serif text-2xl font-bold text-[#153E2C] mb-3">
                      Inclusions
                    </h3>
                    <ul className="space-y-2 text-sm">
                      {inclusions.map((inc, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#153E2C] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {exclusions.length > 0 && (
                  <div className="rounded-3xl bg-white border border-[#E6DDD0] p-6">
                    <h3 className="font-serif text-2xl font-bold text-[#1F261F] mb-3">
                      Exclusions
                    </h3>
                    <ul className="space-y-2 text-sm text-[#746F62]">
                      {exclusions.map((exc, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <X className="w-4 h-4 text-[#B94F28] shrink-0 mt-0.5" />
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl bg-white border border-[#E6DDD0] shadow-lg p-6 sm:p-7 space-y-5">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs text-[#746F62]">
                  <MapPin className="w-3.5 h-3.5 text-[#B94F28]" />
                  {loc(retreat.location, locale) || "Varkala, Kerala"}
                </p>
                {!retreat.hideRate && retreat.price > 0 ? (
                  <div className="mt-2 font-serif text-4xl font-bold text-[#153E2C]">
                    {formatPrice(retreat.price, currency)}
                  </div>
                ) : (
                  <div className="mt-2 font-serif text-3xl font-bold text-[#153E2C]">
                    Price on Request
                  </div>
                )}
                <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#746F62]">
                  <Clock className="w-3.5 h-3.5 text-[#B94F28]" />
                  {retreat.days} Days / {retreat.nights} Nights
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      subject: `Yoga Retreat: ${title}`,
                      category: "retreat",
                    })
                  }
                  className="w-full py-3.5 px-6 rounded-xl bg-[#B94F28] hover:bg-[#9B3F1E] text-white text-sm font-semibold cursor-pointer"
                >
                  Enquire About Retreat
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#153E2C] hover:bg-[#0C2D20] text-white text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
};
