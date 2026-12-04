import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { useLanguage } from "@/context/LanguageContext";
import { formatINR, getCategoryLabel, loc } from "@/utils/localize";
import type { PackageItem } from "@/types/api";

interface PackageCardProps {
  pkg: PackageItem;
  showDescription?: boolean;
}

export const PackageCard: React.FC<PackageCardProps> = ({ pkg, showDescription = false }) => {
  const { locale, t } = useLanguage();
  const title = loc(pkg.title, locale);
  const shortDesc = loc(pkg.shortDescription, locale);
  const duration = loc(pkg.duration, locale) || "Flexible";
  const categoryLabel = getCategoryLabel(pkg.packageCategory, true);
  const badgeText = loc(pkg.badgeText, locale);
  const coverImage = pkg.image || pkg.images?.[0];

  return (
    <Link
      to={`/packages/${pkg.slug}`}
      className="card-elevated rounded-2xl overflow-hidden flex flex-col group focus:outline-none focus:ring-2 focus:ring-[#B94F28]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2E9D9]">
        <ImageWithFallback
          src={coverImage}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C2D20]/25 via-transparent to-transparent pointer-events-none" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-[#153E2C]/92 text-white backdrop-blur-xs shadow-xs">
            {categoryLabel}
          </span>
          {badgeText && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#B94F28] text-white shadow-xs">
              {badgeText}
            </span>
          )}
        </div>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-serif text-[21px] sm:text-[22px] font-bold text-[#1F261F] leading-snug group-hover:text-[#153E2C] transition-colors line-clamp-1">
            {title}
          </h3>
          {showDescription && shortDesc && (
            <p className="text-xs sm:text-[13px] text-[#746F62] mt-1.5 line-clamp-2 leading-relaxed">
              {shortDesc}
            </p>
          )}
        </div>

        <div className="pt-2 border-t border-[#E6DDD0]/60 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs text-[#746F62] min-w-0">
            <Clock className="w-3.5 h-3.5 text-[#153E2C]/70 shrink-0" />
            <span className="truncate">{duration}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {!pkg.hideRate && pkg.price > 0 ? (
              <span className="text-xs sm:text-[13px] font-bold text-[#B94F28]">
                {t.packages.from} {formatINR(pkg.price)}
              </span>
            ) : (
              <span className="text-xs font-semibold text-[#153E2C]">
                {t.packages.explore}
              </span>
            )}
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-full border border-[#E6DDD0] bg-[#FBF5EA] text-[#B94F28] flex items-center justify-center group-hover:bg-[#B94F28] group-hover:text-white group-hover:border-[#B94F28] transition-colors"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};
