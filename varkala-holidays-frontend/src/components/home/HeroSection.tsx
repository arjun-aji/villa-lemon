import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useHeroTextReveal } from "@/hooks/useTextReveal";

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  useHeroTextReveal(heroRef);

  return (
    <section
      ref={heroRef}
      aria-label="Varkala Holidays Hero"
      className="relative overflow-hidden bg-[#FBF5EA] border-b border-[#E6DDD0]/60"
    >
      {/* Full-viewport fit on mobile phones (100svh - header) and full desktop screen (100vh - header) */}
      <div className="relative min-h-[calc(100svh-4.5rem)] lg:min-h-[calc(100vh-5rem)] flex items-end md:items-center">
        <img
          src="/images/hero-varkala.jpg"
          alt="Varkala red cliffs, coconut palms, and Arabian Sea at golden sunset in Kerala"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-[76%_28%] sm:object-[72%_center] md:object-right"
        />

        {/* Mobile bottom-to-top gradient so upper cliffs/palms stay visible on phone and lower text stays crisp */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-0 bg-gradient-to-t from-[#FBF5EA] via-[#FBF5EA]/90 via-48% to-[#FBF5EA]/15"
        />

        {/* Desktop left-to-right gradient fade */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#FBF5EA] via-[#FBF5EA]/88 to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 left-0 w-[54%] bg-gradient-to-r from-[#FBF5EA] via-[#FBF5EA]/82 to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-8 pt-32 pb-8 sm:py-16 lg:py-20">
          <div className="max-w-xl lg:max-w-2xl space-y-4 sm:space-y-5">
            {/* Eyebrow */}
            <div data-gsap-hero className="inline-flex items-center gap-3">
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#B94F28]">
                {t.hero.eyebrow}
              </span>
              <span className="h-px w-10 sm:w-12 bg-[#B94F28]/60" aria-hidden="true" />
            </div>

            {/* Headline */}
            <h1 className="font-serif text-[38px] sm:text-6xl lg:text-[72px] font-bold text-[#153E2C] leading-[1.03] tracking-tight">
              <span data-gsap-hero className="block">{t.hero.titleLine1}</span>
              <span data-gsap-hero className="block italic font-semibold text-[#1F261F] mt-1">
                {t.hero.titleLine2}
              </span>
            </h1>

            {/* Description */}
            <p data-gsap-hero className="text-[15px] sm:text-lg text-[#1F261F]/85 max-w-md leading-relaxed">
              {t.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div data-gsap-hero className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-3.5">
              <Link
                to="/packages"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#B94F28] text-white text-sm font-semibold shadow-md shadow-[#B94F28]/20 hover:bg-[#9B3F1E] transition-all"
              >
                <span>{t.hero.explorePackages}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#plan-trip"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/95 text-[#153E2C] text-sm font-semibold border border-[#E6DDD0] shadow-xs hover:bg-[#F2E9D9] transition-all"
              >
                <Calendar className="w-4 h-4 text-[#B94F28]" />
                <span>{t.hero.planCustomTrip}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
