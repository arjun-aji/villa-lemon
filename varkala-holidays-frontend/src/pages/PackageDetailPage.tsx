import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PackageDetails } from "@/components/packages/PackageDetails";
import { EmptyState, ErrorState, LoadingGrid } from "@/components/common/StateBlocks";
import { getPackageBySlug, getPackageItems, getRelatedPackages } from "@/services/packageService";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import { loc } from "@/utils/localize";
import type { PackageItem } from "@/types/api";

export const PackageDetailPage: React.FC = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const { locale } = useLanguage();
  const [pkg, setPkg] = useState<PackageItem | null>(null);
  const [related, setRelated] = useState<PackageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });

    Promise.all([getPackageBySlug(slug), getPackageItems()])
      .then(async ([detail, allItems]) => {
        if (!active) return;
        setPkg(detail);
        if (detail) {
          const rel = await getRelatedPackages(detail, allItems);
          if (active) setRelated(rel);
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load package details.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const pageTitle = pkg
    ? `${loc(pkg.metaTitle, locale) || loc(pkg.title, locale)} | Varkala Holidays`
    : "Package Details | Varkala Holidays";
  const pageDesc = pkg
    ? loc(pkg.metaDescription, locale) ||
      loc(pkg.shortDescription, locale) ||
      "Explore curated Kerala tours and day trips from Varkala."
    : "Explore curated Kerala tours and day trips from Varkala.";

  useSeo({
    title: pageTitle,
    description: pageDesc,
    canonicalPath: `/packages/${slug}`,
    ogImage: pkg?.ogImage || pkg?.image || "/images/hero-varkala.jpg",
    structuredData: pkg
      ? {
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: loc(pkg.title, locale),
          description: pageDesc,
          image: pkg.image,
          url: `https://varkalaholidays.in/packages/${pkg.slug}`,
          provider: {
            "@type": "TravelAgency",
            name: "Varkala Holidays by Villa Lemon",
          },
          ...(pkg.price > 0 && !pkg.hideRate
            ? {
                offers: {
                  "@type": "Offer",
                  price: pkg.price,
                  priceCurrency: "INR",
                },
              }
            : {}),
        }
      : null,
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

  if (!pkg) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="Package Not Found"
          description="We could not find the package you requested. Browse all available Varkala tours and day trips below."
          action={
            <Link
              to="/packages"
              className="inline-block px-6 py-2.5 rounded-full bg-[#153E2C] text-white text-xs font-semibold"
            >
              View All Packages
            </Link>
          }
        />
      </div>
    );
  }

  return <PackageDetails pkg={pkg} relatedPackages={related} />;
};
