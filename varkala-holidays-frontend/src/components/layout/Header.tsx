import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Globe, ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { useBooking } from "@/context/BookingContext";
import type { SupportedLocale } from "@/types/api";

const LOCALES: { code: SupportedLocale; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "de", label: "DE", name: "Deutsch" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "ru", label: "RU", name: "Русский" },
];

export const Header: React.FC = () => {
  const { locale, setLocale, t } = useLanguage();
  const { openBooking } = useBooking();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const primaryLinks: { to: string; label: string; end?: boolean }[] = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/packages", label: t.nav.packages },
    { to: "/day-trips", label: t.nav.dayTrips },
    { to: "/sightseeing", label: t.nav.sightseeing },
    { to: "/experiences", label: t.nav.experiences },
    { to: "/book-a-ride", label: t.nav.bookRide },
  ];

  const secondaryLinks: { to: string; label: string; end?: boolean }[] = [
    { to: "/stays", label: t.nav.stays },
    { to: "/yoga-retreats", label: t.nav.yogaRetreats },
  ];

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
      isActive ? "text-[#153E2C] font-semibold" : "text-[#1F261F]/80 hover:text-[#153E2C]"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#FBF5EA]/95 backdrop-blur-md border-[#E6DDD0] shadow-sm"
            : "bg-[#FBF5EA]/92 backdrop-blur-sm border-[#E6DDD0]/70"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 lg:h-20 flex items-center justify-between gap-4">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Main Navigation">
            {primaryLinks.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#B94F28]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <span className="h-5 w-px bg-[#746F62]/25 mx-1" aria-hidden="true" />

            {secondaryLinks.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#B94F28]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Compact tablet nav (md to xl) */}
          <nav className="hidden md:flex xl:hidden items-center gap-4" aria-label="Tablet Navigation">
            {primaryLinks.slice(0, 4).map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#B94F28]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right controls: Language Selector + Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#153E2C] bg-[#F2E9D9]/70 hover:bg-[#F2E9D9] border border-[#E6DDD0] transition-colors cursor-pointer"
                aria-label="Select Language"
                aria-expanded={langOpen}
              >
                <Globe className="w-3.5 h-3.5 text-[#153E2C]" />
                <span>{locale.toUpperCase()}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white border border-[#E6DDD0] shadow-lg py-1.5 z-50">
                  {LOCALES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setLocale(item.code);
                        setLangOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                        locale === item.code
                          ? "bg-[#FBF5EA] text-[#B94F28] font-semibold"
                          : "text-[#1F261F] hover:bg-[#FBF5EA]"
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="text-[11px] uppercase opacity-70">{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E6DDD0] bg-white/80 text-[#153E2C] hover:bg-[#F2E9D9] transition-colors cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-[#0C2D20]/45 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside
            className="relative z-10 w-full max-w-xs bg-[#FBF5EA] h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            aria-label="Mobile Navigation"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E6DDD0]">
                <BrandLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-full border border-[#E6DDD0] flex items-center justify-center text-[#153E2C] hover:bg-[#F2E9D9] cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 space-y-1">
                {[...primaryLinks, ...secondaryLinks].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                        isActive
                          ? "bg-[#153E2C] text-white"
                          : "text-[#1F261F] hover:bg-[#F2E9D9]"
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-60" />
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#E6DDD0] space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBooking({ subject: "Custom Varkala Holiday", category: "custom" });
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#B94F28] text-white text-sm font-semibold hover:bg-[#9B3F1E] transition-colors cursor-pointer"
              >
                Plan a Custom Trip
              </button>
              <div className="grid grid-cols-4 gap-1.5">
                {LOCALES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLocale(item.code)}
                    className={`py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      locale === item.code
                        ? "bg-[#153E2C] text-white border-[#153E2C]"
                        : "bg-white text-[#1F261F] border-[#E6DDD0]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
