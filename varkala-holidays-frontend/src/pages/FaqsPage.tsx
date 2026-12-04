import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HelpCircle } from "lucide-react";
import { LoadingGrid } from "@/components/common/StateBlocks";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import { getPackageItems } from "@/services/packageService";
import { getPublishedRetreats } from "@/services/accommodationService";
import { loc } from "@/utils/localize";

interface AggregatedFaq {
  sourceTitle: string;
  sourcePath: string;
  question: string;
  answer: string;
}

export const FaqsPage: React.FC = () => {
  const { locale } = useLanguage();
  const [faqs, setFaqs] = useState<AggregatedFaq[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.allSettled([getPackageItems(), getPublishedRetreats()])
      .then(([pkgRes, retRes]) => {
        if (!active) return;
        const collected: AggregatedFaq[] = [];

        if (pkgRes.status === "fulfilled") {
          for (const pkg of pkgRes.value) {
            const title = loc(pkg.title, locale);
            for (const f of pkg.faqs || []) {
              const q = loc(f.question, locale);
              const a = loc(f.answer, locale);
              if (q && a) {
                collected.push({
                  sourceTitle: title,
                  sourcePath: `/packages/${pkg.slug}`,
                  question: q,
                  answer: a,
                });
              }
            }
          }
        }

        if (retRes.status === "fulfilled") {
          for (const ret of retRes.value) {
            const title = loc(ret.heroTitle, locale);
            for (const f of ret.faqs || []) {
              const q = loc(f.question, locale);
              const a = loc(f.answer, locale);
              if (q && a) {
                collected.push({
                  sourceTitle: title,
                  sourcePath: `/yoga-retreats/${ret.slug}`,
                  question: q,
                  answer: a,
                });
              }
            }
          }
        }

        setFaqs(collected);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [locale]);

  useSeo({
    title: "Frequently Asked Questions | Varkala Holidays",
    description:
      "Answers to common questions about Varkala day trips, sightseeing tours, airport pickups, villa stays and yoga retreats.",
    canonicalPath: "/faqs",
  });

  return (
    <div className="bg-cream-paper min-h-screen py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B94F28]">
            <HelpCircle className="w-4 h-4" />
            Travel Answers
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#153E2C]">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-[#746F62]">
            Questions and practical details compiled directly from our Varkala tour packages and
            retreat programs.
          </p>
        </header>

        {loading ? (
          <LoadingGrid count={3} />
        ) : faqs.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#E6DDD0] p-8 text-center space-y-3">
            <h2 className="font-serif text-2xl font-bold text-[#153E2C]">
              Have a question about your Varkala trip?
            </h2>
            <p className="text-sm text-[#746F62]">
              Our local team is happy to help with custom itineraries, pickup timings, and stay
              recommendations.
            </p>
            <Link
              to="/contact"
              className="inline-block px-6 py-2.5 rounded-full bg-[#B94F28] text-white text-xs font-semibold"
            >
              Contact Our Team
            </Link>
          </div>
        ) : (
          <div className="rounded-3xl bg-white border border-[#E6DDD0] divide-y divide-[#E6DDD0] px-6 sm:px-8">
            {faqs.map((item, idx) => (
              <details key={idx} className="py-5 group">
                <summary className="font-semibold text-base text-[#1F261F] cursor-pointer list-none flex items-start justify-between gap-4">
                  <span>{item.question}</span>
                  <span className="text-[#B94F28] text-xl leading-none group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="text-sm text-[#746F62] mt-2.5 leading-relaxed">{item.answer}</p>
                <Link
                  to={item.sourcePath}
                  className="inline-block mt-2 text-xs font-semibold text-[#153E2C] hover:text-[#B94F28]"
                >
                  Related: {item.sourceTitle} &rarr;
                </Link>
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
