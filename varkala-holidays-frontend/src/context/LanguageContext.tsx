import React, { createContext, useContext, useState, useMemo } from "react";
import type { SupportedLocale } from "@/types/api";

interface UiStrings {
  nav: {
    home: string;
    packages: string;
    dayTrips: string;
    sightseeing: string;
    experiences: string;
    bookRide: string;
    stays: string;
    yogaRetreats: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    explorePackages: string;
    planCustomTrip: string;
  };
  packages: {
    heading: string;
    subtitle: string;
    viewAll: string;
    explore: string;
    from: string;
    onRequest: string;
  };
  common: {
    bookNow: string;
    enquireWhatsapp: string;
    loading: string;
    retry: string;
  };
}

const DICTIONARIES: Record<SupportedLocale, UiStrings> = {
  en: {
    nav: {
      home: "Home",
      packages: "Packages",
      dayTrips: "Day Trips",
      sightseeing: "Sightseeing",
      experiences: "Experiences",
      bookRide: "Book a Ride",
      stays: "Stays",
      yogaRetreats: "Yoga Retreats",
    },
    hero: {
      eyebrow: "VARKALA, KERALA",
      titleLine1: "Explore Kerala",
      titleLine2: "Day Trips & Sightseeing",
      description:
        "Handpicked one-day trips, local sightseeing and immersive experiences from Varkala.",
      explorePackages: "Explore Packages",
      planCustomTrip: "Plan a Custom Trip",
    },
    packages: {
      heading: "Discover Our Day Trips & Sightseeing",
      subtitle: "Popular one-day packages from Varkala to Kerala's most stunning destinations.",
      viewAll: "View All Packages",
      explore: "Explore",
      from: "From",
      onRequest: "Price on request",
    },
    common: {
      bookNow: "Book This Package",
      enquireWhatsapp: "Enquire on WhatsApp",
      loading: "Loading curated experiences...",
      retry: "Try Again",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      packages: "Pakete",
      dayTrips: "Tagesausflüge",
      sightseeing: "Sightseeing",
      experiences: "Erlebnisse",
      bookRide: "Fahrt buchen",
      stays: "Unterkünfte",
      yogaRetreats: "Yoga Retreats",
    },
    hero: {
      eyebrow: "VARKALA, KERALA",
      titleLine1: "Entdecke Kerala",
      titleLine2: "Tagesausflüge & Sightseeing",
      description:
        "Handverlesene Tagestouren, lokale Sehenswürdigkeiten und unvergessliche Erlebnisse ab Varkala.",
      explorePackages: "Pakete entdecken",
      planCustomTrip: "Individuelle Reise planen",
    },
    packages: {
      heading: "Unsere Tagesausflüge & Sightseeing-Touren",
      subtitle: "Beliebte Tagestouren ab Varkala zu den schönsten Zielen Keralas.",
      viewAll: "Alle Pakete ansehen",
      explore: "Entdecken",
      from: "Ab",
      onRequest: "Preis auf Anfrage",
    },
    common: {
      bookNow: "Paket anfragen",
      enquireWhatsapp: "Per WhatsApp anfragen",
      loading: "Erlebnisse werden geladen...",
      retry: "Erneut versuchen",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      packages: "Forfaits",
      dayTrips: "Excursions",
      sightseeing: "Visites",
      experiences: "Expériences",
      bookRide: "Réserver un trajet",
      stays: "Séjours",
      yogaRetreats: "Retraites Yoga",
    },
    hero: {
      eyebrow: "VARKALA, KERALA",
      titleLine1: "Explorez le Kerala",
      titleLine2: "Excursions & Visites",
      description:
        "Excursions d'une journée sélectionnées avec soin, visites locales et expériences immersives depuis Varkala.",
      explorePackages: "Découvrir les forfaits",
      planCustomTrip: "Voyage sur mesure",
    },
    packages: {
      heading: "Découvrez nos excursions et visites",
      subtitle: "Excursions populaires d'une journée depuis Varkala vers les plus beaux sites du Kerala.",
      viewAll: "Voir tous les forfaits",
      explore: "Explorer",
      from: "À partir de",
      onRequest: "Tarif sur demande",
    },
    common: {
      bookNow: "Réserver ce forfait",
      enquireWhatsapp: "Demander sur WhatsApp",
      loading: "Chargement des expériences...",
      retry: "Réessayer",
    },
  },
  ru: {
    nav: {
      home: "Главная",
      packages: "Туры",
      dayTrips: "Однодневные туры",
      sightseeing: "Экскурсии",
      experiences: "Впечатления",
      bookRide: "Заказать трансфер",
      stays: "Виллы",
      yogaRetreats: "Йога-ретриты",
    },
    hero: {
      eyebrow: "ВАРКАЛА, КЕРАЛА",
      titleLine1: "Откройте Кералу",
      titleLine2: "Туры и Экскурсии",
      description:
        "Тщательно отобранные однодневные поездки, местные экскурсии и незабываемые впечатления из Варкалы.",
      explorePackages: "Смотреть туры",
      planCustomTrip: "Индивидуальный тур",
    },
    packages: {
      heading: "Наши однодневные туры и экскурсии",
      subtitle: "Популярные маршруты из Варкалы к самым живописным местам Кералы.",
      viewAll: "Все туры",
      explore: "Подробнее",
      from: "От",
      onRequest: "Цена по запросу",
    },
    common: {
      bookNow: "Забронировать тур",
      enquireWhatsapp: "Написать в WhatsApp",
      loading: "Загрузка туров...",
      retry: "Повторить",
    },
  },
};

interface LanguageContextValue {
  locale: SupportedLocale;
  setLocale: (locale: SupportedLocale) => void;
  t: UiStrings;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: DICTIONARIES.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(() => {
    if (typeof window === "undefined") return "en";
    const saved = window.localStorage.getItem("vh_locale") as SupportedLocale | null;
    if (saved && ["en", "de", "fr", "ru"].includes(saved)) return saved;
    return "en";
  });

  const setLocale = (next: SupportedLocale) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("vh_locale", next);
      document.documentElement.lang = next;
    }
  };

  const value = useMemo(
    () => ({ locale, setLocale, t: DICTIONARIES[locale] }),
    [locale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
