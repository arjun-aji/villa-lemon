import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Compass, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSeo } from "@/hooks/useSeo";
import { getHomepageConfig } from "@/services/mediaService";
import { loc } from "@/utils/localize";
import type { HomepageData } from "@/types/api";

export const AboutPage: React.FC = () => {
  const { locale } = useLanguage();
  const [homepage, setHomepage] = useState<HomepageData | null>(null);

  useEffect(() => {
    getHomepageConfig().then(setHomepage).catch(() => {});
  }, []);

  useSeo({
    title: "About Varkala Holidays by Villa Lemon | Local Kerala Travel Team",
    description:
      "Learn about Varkala Holidays by Villa Lemon — local Varkala hospitality, day trips, sightseeing, backwater experiences and private villa stays.",
    canonicalPath: "/about",
  });

  const heading =
    (homepage?.about?.heading ? loc(homepage.about.heading, locale) : "") ||
    "Curated Kerala Travel by Villa Lemon";
  const paragraph1 =
    (homepage?.about?.paragraph1 ? loc(homepage.about.paragraph1, locale) : "") ||
    "Varkala Holidays is the dedicated travel, day-trip, and local experiences platform by Villa Lemon in Kurakkanni, Varkala.";
  const paragraph2 =
    (homepage?.about?.paragraph2 ? loc(homepage.about.paragraph2, locale) : "") ||
    "From cliffside sunsets and serene backwater canoe rides to temple heritage trails, airport pickups, and peaceful villa stays, our local team plans every journey with care.";

  return (
    <div className="bg-cream-paper min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B94F28]">
              Varkala Holidays by Villa Lemon
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#153E2C] leading-tight">
              {heading}
            </h1>
            <p className="text-base text-[#1F261F] leading-relaxed">{paragraph1}</p>
            <p className="text-sm sm:text-base text-[#746F62] leading-relaxed">{paragraph2}</p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/packages"
                className="px-6 py-3 rounded-xl bg-[#B94F28] text-white text-sm font-semibold hover:bg-[#9B3F1E] transition-colors"
              >
                Explore Packages
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-xl bg-white border border-[#E6DDD0] text-[#153E2C] text-sm font-semibold hover:bg-[#F2E9D9] transition-colors"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-[#E6DDD0] aspect-[16/10]">
              <img
                src="/images/hero-varkala.jpg"
                alt="Varkala coastline and cliffs"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Compass,
              title: "Local Expertise",
              desc: "Handcrafted day trips led by Varkala locals who know hidden beaches and backwaters.",
            },
            {
              icon: ShieldCheck,
              title: "Transparent & Reliable",
              desc: "Same trusted Villa Lemon team, transparent fares, and clean private AC vehicles.",
            },
            {
              icon: Leaf,
              title: "Nature & Heritage",
              desc: "Responsible visits to mangroves, backwaters, temples and local craft communities.",
            },
            {
              icon: HeartHandshake,
              title: "Personalised Care",
              desc: "Every itinerary adapts to your group size, pace, and stay schedule.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl bg-white border border-[#E6DDD0] p-6 space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FBF5EA] text-[#B94F28] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#153E2C]">{card.title}</h2>
                <p className="text-xs sm:text-sm text-[#746F62] leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
