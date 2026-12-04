import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Compass,
  Gauge,
  HelpCircle,
  Info,
  MapPin,
  MessageCircle,
  Shield,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { PackageGrid } from "@/components/packages/PackageGrid";
import { useLanguage } from "@/context/LanguageContext";
import { useBooking } from "@/context/BookingContext";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { buildWhatsAppUrl } from "@/services/bookingService";
import { getGalleryArray } from "@/services/mediaService";
import { formatINR, getCategoryLabel, loc } from "@/utils/localize";
import type { ItineraryStep, PackageItem } from "@/types/api";

interface PackageDetailsProps {
  pkg: PackageItem;
  relatedPackages: PackageItem[];
}

const ItineraryTimeline: React.FC<{ steps: ItineraryStep[]; locale: "en" | "de" | "fr" | "ru" }> = ({
  steps,
  locale,
}) => (
  <ol className="relative border-l-2 border-[#E6DDD0] ml-3 space-y-6 py-1">
    {steps.map((step, idx) => {
      const time = loc(step.timeOrDay, locale);
      const activity = loc(step.activity, locale);
      const desc = loc(step.desc, locale);
      return (
        <li key={idx} className="ml-6 relative">
          <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#B94F28] ring-4 ring-[#FBF5EA]" />
          {time && (
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#B94F28] bg-[#B94F28]/10 px-2.5 py-0.5 rounded-full mb-1">
              {time}
            </span>
          )}
          {activity && (
            <h4 className="font-serif text-xl font-semibold text-[#1F261F]">{activity}</h4>
          )}
          {desc && <p className="text-sm text-[#746F62] mt-1 leading-relaxed">{desc}</p>}
        </li>
      );
    })}
  </ol>
);

export const PackageDetails: React.FC<PackageDetailsProps> = ({ pkg, relatedPackages }) => {
  const { locale, t } = useLanguage();
  const { openBooking } = useBooking();
  const { contact } = useSiteConfig();
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const title = loc(pkg.title, locale);
  const categoryLabel = getCategoryLabel(pkg.packageCategory, false);
  const duration = loc(pkg.duration, locale);
  const tagline = loc(pkg.tagline, locale);
  const shortDesc = loc(pkg.shortDescription, locale);
  const overview = loc(pkg.tourOverview, locale);
  const aboutText = loc(pkg.aboutText, locale);
  const location = loc(pkg.location, locale);
  const pricePeriod = loc(pkg.pricePeriod, locale);
  const difficulty = loc(pkg.difficulty, locale);
  const groupSize = loc(pkg.groupSize, locale);
  const travelTime = loc(pkg.travelTime, locale);
  const entryFee = loc(pkg.entryFee, locale);
  const optionalCharges = loc(pkg.optionalCharges, locale);
  const bestTime = loc(pkg.bestTime, locale);
  const dressCode = loc(pkg.dressCode, locale);
  const cancellation = loc(pkg.cancellation, locale);
  const refund = loc(pkg.refund, locale);
  const pickup = loc(pkg.pickup, locale);
  const drop = loc(pkg.drop, locale);
  const notes = loc(pkg.notes, locale);

  const heroImages = getGalleryArray(pkg.image, pkg.images);
  const galleryImages = Array.from(
    new Set([
      ...(pkg.gallery || []),
      ...(pkg.aboutImages || []),
      ...(pkg.aboutImage ? [pkg.aboutImage] : []),
      ...(pkg.images || []),
    ])
  ).filter((img) => img && img !== heroImages[0]);

  const highlights = (pkg.highlights || []).filter((h) => loc(h.label, locale));
  const inclusions = (pkg.inclusions || []).map((i) => loc(i, locale)).filter(Boolean);
  const exclusions = (pkg.exclusions || []).map((e) => loc(e, locale)).filter(Boolean);
  const quickFacts = (pkg.quickFacts || []).filter(
    (q) => loc(q.key, locale) && loc(q.value, locale)
  );
  const thingsToBring = (pkg.thingsToBring || []).map((b) => loc(b, locale)).filter(Boolean);
  const nearbyAttractions = (pkg.nearbyAttractions || []).filter((a) => loc(a.name, locale));
  const faqs = (pkg.faqs || []).filter((f) => loc(f.question, locale) && loc(f.answer, locale));

  const hasMultiDayItinerary =
    Boolean(pkg.hasMultipleDays) && (pkg.itineraryDays?.length || 0) > 0;
  const hasSingleItinerary = (pkg.itinerary?.length || 0) > 0;
  const hasEveningItinerary = (pkg.itineraryEvening?.length || 0) > 0;

  const hasImportantInfo = Boolean(
    travelTime ||
      entryFee ||
      optionalCharges ||
      bestTime ||
      dressCode ||
      pickup ||
      drop ||
      cancellation ||
      refund ||
      notes ||
      thingsToBring.length > 0 ||
      quickFacts.length > 0
  );

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsapp,
    `Hello Varkala Holidays! I would like to enquire about the package: ${title}`
  );

  return (
    <article className="bg-[#FBF5EA] min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative h-[52vh] min-h-[380px] max-h-[540px] w-full overflow-hidden bg-[#0C2D20]">
        <ImageWithFallback
          src={heroImages[0]}
          alt={title}
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C2D20]/90 via-[#0C2D20]/45 to-[#0C2D20]/25" />

        <div className="absolute inset-0 flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
          <div>
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FBF5EA]/90 text-[#153E2C] text-xs font-semibold hover:bg-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Packages
            </Link>
          </div>

          <div className="max-w-3xl text-white space-y-3">
            {/* 3. Category & Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1 rounded-full bg-[#153E2C] border border-white/20 text-xs font-semibold tracking-wide">
                {categoryLabel}
              </span>
              {loc(pkg.badgeText, locale) && (
                <span className="px-3.5 py-1 rounded-full bg-[#B94F28] text-xs font-semibold">
                  {loc(pkg.badgeText, locale)}
                </span>
              )}
              {duration && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  {duration}
                </span>
              )}
              {location && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs">
                  <MapPin className="w-3.5 h-3.5" />
                  {location}
                </span>
              )}
            </div>

            {/* 2. Package Name */}
            <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-white">
              {title}
            </h1>
            {tagline && <p className="text-sm sm:text-base text-[#F2E9D9]/90">{tagline}</p>}
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Details Column */}
        <div className="lg:col-span-8 space-y-10">
          {/* 4 & 5. Quick Meta Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {duration && (
              <div className="rounded-2xl bg-white border border-[#E6DDD0] p-4">
                <Clock className="w-4 h-4 text-[#B94F28] mb-1.5" />
                <div className="text-[11px] uppercase tracking-wider text-[#746F62]">Duration</div>
                <div className="text-sm font-semibold text-[#1F261F] mt-0.5">{duration}</div>
              </div>
            )}
            {groupSize && (
              <div className="rounded-2xl bg-white border border-[#E6DDD0] p-4">
                <Users className="w-4 h-4 text-[#B94F28] mb-1.5" />
                <div className="text-[11px] uppercase tracking-wider text-[#746F62]">Group Size</div>
                <div className="text-sm font-semibold text-[#1F261F] mt-0.5">{groupSize}</div>
              </div>
            )}
            {difficulty && (
              <div className="rounded-2xl bg-white border border-[#E6DDD0] p-4">
                <Gauge className="w-4 h-4 text-[#B94F28] mb-1.5" />
                <div className="text-[11px] uppercase tracking-wider text-[#746F62]">Pace / Level</div>
                <div className="text-sm font-semibold text-[#1F261F] mt-0.5">{difficulty}</div>
              </div>
            )}
            {location && (
              <div className="rounded-2xl bg-white border border-[#E6DDD0] p-4">
                <MapPin className="w-4 h-4 text-[#B94F28] mb-1.5" />
                <div className="text-[11px] uppercase tracking-wider text-[#746F62]">Location</div>
                <div className="text-sm font-semibold text-[#1F261F] mt-0.5">{location}</div>
              </div>
            )}
          </div>

          {/* 6. Overview & 7. Detailed Description */}
          {(overview || shortDesc || aboutText) && (
            <section className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-3xl font-bold text-[#153E2C]">Overview</h2>
              {(overview || shortDesc) && (
                <p className="text-[#1F261F] text-base leading-relaxed whitespace-pre-line">
                  {overview || shortDesc}
                </p>
              )}
              {aboutText && aboutText !== (overview || shortDesc) && (
                <div className="pt-2 border-t border-[#E6DDD0]/60">
                  <h3 className="font-serif text-2xl font-semibold text-[#153E2C] mb-2">
                    Experience Details
                  </h3>
                  <p className="text-sm sm:text-base text-[#746F62] leading-relaxed whitespace-pre-line">
                    {aboutText}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* 8. Highlights */}
          {highlights.length > 0 && (
            <section className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8">
              <h2 className="font-serif text-3xl font-bold text-[#153E2C] mb-5">
                Trip Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {highlights.map((h, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl bg-[#FBF5EA] border border-[#E6DDD0]/70 p-4"
                  >
                    <Sparkles className="w-4 h-4 text-[#B94F28] shrink-0 mt-1" />
                    <span className="text-sm font-medium text-[#1F261F]">
                      {loc(h.label, locale)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 9. Itinerary */}
          {(hasMultiDayItinerary || hasSingleItinerary || hasEveningItinerary) && (
            <section className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2.5">
                <Compass className="w-6 h-6 text-[#B94F28]" />
                <h2 className="font-serif text-3xl font-bold text-[#153E2C]">Itinerary</h2>
              </div>

              {hasMultiDayItinerary &&
                pkg.itineraryDays?.map((day, dIdx) => (
                  <div key={dIdx} className="space-y-4 pt-2 border-t border-[#E6DDD0]/70 first:border-t-0 first:pt-0">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[#153E2C]">
                        {loc(day.dayTitle, locale) || `Day ${dIdx + 1}`}
                      </h3>
                      {loc(day.dayDescription, locale) && (
                        <p className="text-sm text-[#746F62] mt-1">
                          {loc(day.dayDescription, locale)}
                        </p>
                      )}
                    </div>
                    <ItineraryTimeline steps={day.steps || []} locale={locale} />
                  </div>
                ))}

              {!hasMultiDayItinerary && hasSingleItinerary && (
                <ItineraryTimeline steps={pkg.itinerary || []} locale={locale} />
              )}

              {!hasMultiDayItinerary && hasEveningItinerary && (
                <div className="pt-4 border-t border-[#E6DDD0]/70 space-y-4">
                  <h3 className="font-serif text-2xl font-semibold text-[#153E2C]">
                    Evening / Optional Schedule
                  </h3>
                  <ItineraryTimeline steps={pkg.itineraryEvening || []} locale={locale} />
                </div>
              )}
            </section>
          )}

          {/* 10 & 11. Inclusions & Exclusions */}
          {(inclusions.length > 0 || exclusions.length > 0) && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {inclusions.length > 0 && (
                <div className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-7">
                  <h2 className="font-serif text-2xl font-bold text-[#153E2C] mb-4">
                    Inclusions
                  </h2>
                  <ul className="space-y-2.5">
                    {inclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#1F261F]">
                        <Check className="w-4 h-4 text-[#153E2C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {exclusions.length > 0 && (
                <div className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-7">
                  <h2 className="font-serif text-2xl font-bold text-[#1F261F] mb-4">
                    Exclusions
                  </h2>
                  <ul className="space-y-2.5">
                    {exclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#746F62]">
                        <X className="w-4 h-4 text-[#B94F28] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* 12. Important Information */}
          {hasImportantInfo && (
            <section className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5">
                <Info className="w-5 h-5 text-[#B94F28]" />
                <h2 className="font-serif text-3xl font-bold text-[#153E2C]">
                  Important Information
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                {travelTime && (
                  <div className="rounded-xl bg-[#FBF5EA] p-4">
                    <span className="font-semibold text-[#153E2C] block">Travel Time</span>
                    <span className="text-[#746F62]">{travelTime}</span>
                  </div>
                )}
                {bestTime && (
                  <div className="rounded-xl bg-[#FBF5EA] p-4">
                    <span className="font-semibold text-[#153E2C] block">Best Time</span>
                    <span className="text-[#746F62]">{bestTime}</span>
                  </div>
                )}
                {pickup && (
                  <div className="rounded-xl bg-[#FBF5EA] p-4">
                    <span className="font-semibold text-[#153E2C] block">Pickup</span>
                    <span className="text-[#746F62]">{pickup}</span>
                  </div>
                )}
                {drop && (
                  <div className="rounded-xl bg-[#FBF5EA] p-4">
                    <span className="font-semibold text-[#153E2C] block">Drop-off</span>
                    <span className="text-[#746F62]">{drop}</span>
                  </div>
                )}
                {entryFee && (
                  <div className="rounded-xl bg-[#FBF5EA] p-4">
                    <span className="font-semibold text-[#153E2C] block">Entry Fees</span>
                    <span className="text-[#746F62]">{entryFee}</span>
                  </div>
                )}
                {optionalCharges && (
                  <div className="rounded-xl bg-[#FBF5EA] p-4">
                    <span className="font-semibold text-[#153E2C] block">Optional Charges</span>
                    <span className="text-[#746F62]">{optionalCharges}</span>
                  </div>
                )}
                {dressCode && (
                  <div className="rounded-xl bg-[#FBF5EA] p-4">
                    <span className="font-semibold text-[#153E2C] block">Dress Code</span>
                    <span className="text-[#746F62]">{dressCode}</span>
                  </div>
                )}
                {cancellation && (
                  <div className="rounded-xl bg-[#FBF5EA] p-4">
                    <span className="font-semibold text-[#153E2C] block">Cancellation</span>
                    <span className="text-[#746F62]">{cancellation}</span>
                  </div>
                )}
                {refund && (
                  <div className="rounded-xl bg-[#FBF5EA] p-4">
                    <span className="font-semibold text-[#153E2C] block">Refund Policy</span>
                    <span className="text-[#746F62]">{refund}</span>
                  </div>
                )}
                {quickFacts.map((fact, idx) => (
                  <div key={idx} className="rounded-xl bg-[#FBF5EA] p-4">
                    <span className="font-semibold text-[#153E2C] block">
                      {loc(fact.key, locale)}
                    </span>
                    <span className="text-[#746F62]">{loc(fact.value, locale)}</span>
                  </div>
                ))}
              </div>

              {thingsToBring.length > 0 && (
                <div className="pt-2">
                  <h3 className="font-serif text-xl font-semibold text-[#153E2C] mb-2">
                    What to Bring
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {thingsToBring.map((thing, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-full bg-[#F2E9D9] text-xs font-medium text-[#1F261F]"
                      >
                        {thing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {nearbyAttractions.length > 0 && (
                <div className="pt-2">
                  <h3 className="font-serif text-xl font-semibold text-[#153E2C] mb-2">
                    Nearby Attractions
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    {nearbyAttractions.map((attr, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between rounded-xl bg-[#FBF5EA] px-3.5 py-2"
                      >
                        <span className="text-[#1F261F] font-medium">{loc(attr.name, locale)}</span>
                        {loc(attr.distance, locale) && (
                          <span className="text-xs text-[#746F62]">{loc(attr.distance, locale)}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {notes && (
                <div className="rounded-2xl bg-[#F2E9D9]/70 border border-[#E6DDD0] p-4 text-sm text-[#1F261F]">
                  <span className="font-semibold text-[#153E2C] block mb-1">Note</span>
                  <p className="whitespace-pre-line text-[#746F62]">{notes}</p>
                </div>
              )}
            </section>
          )}

          {/* Package FAQs if present */}
          {faqs.length > 0 && (
            <section className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-5 h-5 text-[#B94F28]" />
                <h2 className="font-serif text-3xl font-bold text-[#153E2C]">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="divide-y divide-[#E6DDD0]">
                {faqs.map((faq, idx) => (
                  <details key={idx} className="py-3.5 group">
                    <summary className="font-semibold text-sm sm:text-base text-[#1F261F] cursor-pointer list-none flex items-center justify-between gap-4">
                      <span>{loc(faq.question, locale)}</span>
                      <span className="text-[#B94F28] text-lg leading-none group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="text-sm text-[#746F62] mt-2 leading-relaxed">
                      {loc(faq.answer, locale)}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* 13. Gallery */}
          {galleryImages.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif text-3xl font-bold text-[#153E2C]">Photo Gallery</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxImg(imgUrl)}
                    className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F2E9D9] border border-[#E6DDD0] group cursor-pointer"
                  >
                    <ImageWithFallback
                      src={imgUrl}
                      alt={`${title} view ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* 15. Sticky Booking Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl bg-white border border-[#E6DDD0] shadow-lg p-6 sm:p-7 space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#746F62]">
                {categoryLabel}
              </span>
              {!pkg.hideRate && pkg.price > 0 ? (
                <div className="mt-2 flex items-baseline gap-2.5 flex-wrap">
                  <span className="font-serif text-4xl font-bold text-[#153E2C]">
                    {formatINR(pkg.price)}
                  </span>
                  {pkg.actualPrice && pkg.actualPrice > pkg.price && (
                    <span className="text-base line-through text-[#746F62]">
                      {formatINR(pkg.actualPrice)}
                    </span>
                  )}
                  {pricePeriod && <span className="text-xs text-[#746F62]">{pricePeriod}</span>}
                </div>
              ) : (
                <div className="mt-2 font-serif text-3xl font-bold text-[#153E2C]">
                  {t.packages.onRequest}
                </div>
              )}
            </div>

            <div className="space-y-2.5 py-4 border-y border-[#E6DDD0] text-sm text-[#1F261F]">
              {duration && (
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#B94F28]" />
                  <span>Duration: {duration}</span>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#B94F28]" />
                <span>Available daily &middot; Customisable timings</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-[#153E2C]" />
                <span>Operated by Villa Lemon local team</span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() =>
                  openBooking({
                    subject: title,
                    category: "package",
                    defaultNotes: `I would like to book the "${title}" package${
                      duration ? ` (${duration})` : ""
                    }.`,
                  })
                }
                className="w-full py-3.5 px-6 rounded-xl bg-[#B94F28] text-white text-sm font-semibold hover:bg-[#9B3F1E] transition-colors shadow-sm cursor-pointer"
              >
                {t.common.bookNow}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#153E2C] text-white text-sm font-semibold hover:bg-[#0C2D20] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                {t.common.enquireWhatsapp}
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* 14. Related Packages */}
      {relatedPackages.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-6 border-t border-[#E6DDD0]">
          <div className="flex items-end justify-between mb-7 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B94F28]">
                More To Explore
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#153E2C] mt-1">
                Related Packages
              </h2>
            </div>
            <Link
              to="/packages"
              className="text-sm font-semibold text-[#B94F28] hover:underline shrink-0"
            >
              View All Packages &rarr;
            </Link>
          </div>
          <PackageGrid packages={relatedPackages} />
        </section>
      )}

      {/* Gallery Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-[#0C2D20]/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white text-[#153E2C] flex items-center justify-center cursor-pointer"
            aria-label="Close image preview"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImg}
            alt={title}
            className="max-w-full max-h-[88vh] rounded-2xl object-contain"
          />
        </div>
      )}
    </article>
  );
};
