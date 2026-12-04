import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Bath, BedDouble, Check, Clock, MapPin, MessageCircle, Users } from "lucide-react";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { useLanguage } from "@/context/LanguageContext";
import { useBooking } from "@/context/BookingContext";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { useSeo } from "@/hooks/useSeo";
import { getAccommodationBySlug } from "@/services/accommodationService";
import { buildWhatsAppUrl } from "@/services/bookingService";
import { getGalleryArray } from "@/services/mediaService";
import { formatINR, loc } from "@/utils/localize";
import type { AccommodationItem } from "@/types/api";

export const StayDetailPage: React.FC = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const { locale } = useLanguage();
  const { openBooking } = useBooking();
  const { contact } = useSiteConfig();

  const [stay, setStay] = useState<AccommodationItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
    getAccommodationBySlug(slug)
      .then((data) => {
        if (active) setStay(data);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Failed to load stay.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const title = stay ? loc(stay.title, locale) : "Villa Stay";
  useSeo({
    title: `${title} | Varkala Holidays`,
    description: stay ? loc(stay.shortDescription, locale) : "Stay at Villa Lemon in Varkala.",
    canonicalPath: `/stays/${slug}`,
    ogImage: stay?.image,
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

  if (!stay) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="Stay Not Found"
          description="Explore all available villas, private floors, and rooms in Varkala."
          action={
            <Link
              to="/stays"
              className="inline-block px-5 py-2.5 rounded-full bg-[#153E2C] text-white text-xs font-semibold"
            >
              View All Stays
            </Link>
          }
        />
      </div>
    );
  }

  const gallery = getGalleryArray(stay.image, [...(stay.images || []), ...(stay.gallery || [])]);
  const amenities = (stay.roomAmenities || []).map((a) => loc(a, locale)).filter(Boolean);
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsapp,
    `Hello Varkala Holidays! I'd like to enquire about staying at ${title}.`
  );

  return (
    <article className="bg-cream-paper min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Link
            to="/stays"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#153E2C] hover:text-[#B94F28]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Stays
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-3xl overflow-hidden aspect-[16/10] bg-[#F2E9D9] border border-[#E6DDD0]">
              <ImageWithFallback
                src={gallery[0]}
                alt={title}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#153E2C] text-white text-xs font-semibold uppercase">
                {stay.accommodationType}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#153E2C]">{title}</h1>
              {loc(stay.tagline, locale) && (
                <p className="text-base text-[#746F62]">{loc(stay.tagline, locale)}</p>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-white border border-[#E6DDD0] p-4">
                <BedDouble className="w-4 h-4 text-[#B94F28] mb-1" />
                <div className="text-xs text-[#746F62]">Bedrooms</div>
                <div className="text-sm font-semibold text-[#1F261F]">{stay.bedrooms}</div>
              </div>
              <div className="rounded-2xl bg-white border border-[#E6DDD0] p-4">
                <Bath className="w-4 h-4 text-[#B94F28] mb-1" />
                <div className="text-xs text-[#746F62]">Bathrooms</div>
                <div className="text-sm font-semibold text-[#1F261F]">{stay.bathrooms}</div>
              </div>
              <div className="rounded-2xl bg-white border border-[#E6DDD0] p-4">
                <Users className="w-4 h-4 text-[#B94F28] mb-1" />
                <div className="text-xs text-[#746F62]">Max Guests</div>
                <div className="text-sm font-semibold text-[#1F261F]">{stay.guests}</div>
              </div>
              <div className="rounded-2xl bg-white border border-[#E6DDD0] p-4">
                <Clock className="w-4 h-4 text-[#B94F28] mb-1" />
                <div className="text-xs text-[#746F62]">Check-in / Out</div>
                <div className="text-xs font-semibold text-[#1F261F]">
                  {stay.checkInTime} / {stay.checkOutTime}
                </div>
              </div>
            </div>

            <section className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-3xl font-bold text-[#153E2C]">About This Stay</h2>
              <p className="text-sm sm:text-base text-[#1F261F] leading-relaxed whitespace-pre-line">
                {loc(stay.aboutText1, locale) || loc(stay.shortDescription, locale)}
              </p>
              {loc(stay.aboutText2, locale) && (
                <p className="text-sm sm:text-base text-[#746F62] leading-relaxed whitespace-pre-line">
                  {loc(stay.aboutText2, locale)}
                </p>
              )}
            </section>

            {amenities.length > 0 && (
              <section className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-bold text-[#153E2C] mb-4">
                  Amenities &amp; Comforts
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {amenities.map((a, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-[#1F261F]">
                      <Check className="w-4 h-4 text-[#153E2C] shrink-0" />
                      <span>{a}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {gallery.length > 1 && (
              <section className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {gallery.slice(1).map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F2E9D9] border border-[#E6DDD0]"
                  >
                    <ImageWithFallback
                      src={imgUrl}
                      alt={`${title} photo ${idx + 2}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl bg-white border border-[#E6DDD0] shadow-lg p-6 sm:p-7 space-y-5">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs text-[#746F62]">
                  <MapPin className="w-3.5 h-3.5 text-[#B94F28]" />
                  {loc(stay.location, locale)}
                </p>
                {!stay.hideRate && stay.price > 0 ? (
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-serif text-4xl font-bold text-[#153E2C]">
                      {formatINR(stay.price)}
                    </span>
                    <span className="text-xs text-[#746F62]">
                      / {loc(stay.pricePeriod, locale) || "night"}
                    </span>
                  </div>
                ) : (
                  <div className="mt-2 font-serif text-3xl font-bold text-[#153E2C]">
                    Price on Request
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      subject: stay ? `Stay: ${title}` : "Villa Stay",
                      category: "stay",
                    })
                  }
                  className="w-full py-3.5 px-6 rounded-xl bg-[#B94F28] hover:bg-[#9B3F1E] text-white text-sm font-semibold cursor-pointer"
                >
                  Enquire to Book Stay
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#153E2C] hover:bg-[#0C2D20] text-white text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Booking
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
};
