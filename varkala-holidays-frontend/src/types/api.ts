export type SupportedLocale = "en" | "de" | "fr" | "ru";

export interface LocalizedText {
  en: string;
  de?: string;
  fr?: string;
  ru?: string;
}

export type PackageCategoryKey =
  | "varkalaSightseeing"
  | "dayTrips"
  | "backwaterExperiences"
  | "adventureActivities"
  | "varkalaPackages";

export interface PackageOverview {
  _id: string;
  category: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  images?: string[];
  explore: LocalizedText;
  href: string;
  displayOrder?: number;
  template?: string;
}

export interface PackageHighlight {
  icon?: string;
  label: LocalizedText;
}

export interface WhyLoveUsItem {
  icon?: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ItineraryStep {
  timeOrDay: LocalizedText;
  activity: LocalizedText;
  desc: LocalizedText;
}

export interface ItineraryDay {
  dayTitle?: LocalizedText;
  dayDescription?: LocalizedText;
  steps: ItineraryStep[];
}

export interface QuickFact {
  key: LocalizedText;
  value: LocalizedText;
}

export interface NearbyAttraction {
  name: LocalizedText;
  distance: LocalizedText;
}

export interface FaqEntry {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface PackageItem {
  _id: string;
  packageCategory: PackageCategoryKey[] | PackageCategoryKey;
  title: LocalizedText;
  slug: string;
  price: number;
  actualPrice?: number;
  pricePeriod?: LocalizedText;
  image: string;
  images?: string[];
  aboutImage?: string;
  aboutImages?: string[];
  duration?: LocalizedText;
  shortDescription: LocalizedText;
  tagline?: LocalizedText;
  aboutText?: LocalizedText;
  itinerary?: ItineraryStep[];
  itineraryEvening?: ItineraryStep[];
  hasMultipleDays?: boolean;
  itineraryDays?: ItineraryDay[];
  inclusions?: LocalizedText[];
  exclusions?: LocalizedText[];
  highlights?: PackageHighlight[];
  whyGuestsLoveUs?: WhyLoveUsItem[];
  travelTime?: LocalizedText;
  entryFee?: LocalizedText;
  optionalCharges?: LocalizedText;
  difficulty?: LocalizedText;
  groupSize?: LocalizedText;
  location?: LocalizedText;
  tourOverview?: LocalizedText;
  bestTime?: LocalizedText;
  dressCode?: LocalizedText;
  cta?: LocalizedText;
  gallery?: string[];
  video?: string;
  quickFacts?: QuickFact[];
  thingsToBring?: LocalizedText[];
  nearbyAttractions?: NearbyAttraction[];
  relatedPackages?: string[];
  faqs?: FaqEntry[];
  metaTitle?: LocalizedText;
  metaDescription?: LocalizedText;
  keywords?: LocalizedText;
  ogImage?: string;
  canonicalUrl?: string;
  cancellation?: LocalizedText;
  refund?: LocalizedText;
  pickup?: LocalizedText;
  drop?: LocalizedText;
  notes?: LocalizedText;
  displayOrder?: number;
  hideRate?: boolean;
  badgeText?: LocalizedText;
  createdAt?: string;
  updatedAt?: string;
}

export interface AccommodationOverview {
  _id: string;
  type: "villa" | "floor" | "room";
  title: LocalizedText;
  description: LocalizedText;
  price: LocalizedText;
  image: string;
  images?: string[];
  explore: LocalizedText;
  href: string;
  displayOrder?: number;
  hideRate?: boolean;
}

export interface AccommodationItem {
  _id: string;
  accommodationType: "villa" | "floor" | "room";
  title: LocalizedText;
  slug: string;
  price: number;
  actualPrice?: number;
  pricePeriod: LocalizedText;
  image: string;
  images?: string[];
  aboutImage: string;
  aboutImages?: string[];
  bedrooms: number;
  bathrooms: number;
  guests: number;
  location: LocalizedText;
  shortDescription: LocalizedText;
  tagline: LocalizedText;
  aboutText1: LocalizedText;
  aboutText2: LocalizedText;
  highlights: PackageHighlight[];
  whyGuestsLoveUs: WhyLoveUsItem[];
  distances: { place: LocalizedText; distance: LocalizedText }[];
  perfectLocationText: LocalizedText;
  roomAmenities: LocalizedText[];
  idealFor: LocalizedText[];
  groupAccommodationText: LocalizedText;
  checkInTime: string;
  checkOutTime: string;
  checkInOutRules: LocalizedText[];
  additionalServices: { service: LocalizedText; details: LocalizedText }[];
  mapLink?: string;
  gallery?: string[];
  relatedAccommodations?: string[];
  displayOrder?: number;
  badgeText?: LocalizedText;
  hideRate?: boolean;
  metaTitle?: LocalizedText;
  metaDescription?: LocalizedText;
  notes?: LocalizedText;
}

export interface YogaProgram {
  _id: string;
  type: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  images?: string[];
  explore: LocalizedText;
  href: string;
  displayOrder?: number;
}

export interface YogaItem {
  _id: string;
  yogaType: string;
  title: LocalizedText;
  slug: string;
  price: number;
  actualPrice?: number;
  pricePeriod: LocalizedText;
  image: string;
  images?: string[];
  aboutImage: string;
  aboutImages?: string[];
  duration: LocalizedText;
  shortDescription: LocalizedText;
  tagline: LocalizedText;
  aboutText: LocalizedText;
  schedule: { time: LocalizedText; activity: LocalizedText }[];
  benefits: LocalizedText[];
  inclusions: LocalizedText[];
  relatedYoga?: string[];
  displayOrder?: number;
  hideRate?: boolean;
}

export interface RetreatRoom {
  name: LocalizedText;
  image: string;
  description: LocalizedText;
  occupancy: number;
  isPrivate: boolean;
  hasAC: boolean;
  hasBathroom: boolean;
  hasBalcony: boolean;
  sharedPrice: number;
  privatePrice: number;
  features: LocalizedText[];
  hideRate?: boolean;
}

export interface Retreat {
  _id: string;
  yogaType?: string;
  slug: string;
  days: number;
  nights: number;
  price: number;
  actualPrice?: number;
  location: LocalizedText;
  difficulty: LocalizedText;
  yogaLevel: LocalizedText;
  language: LocalizedText;
  groupSize: LocalizedText;
  certificate: boolean;
  accommodationType: LocalizedText;
  status: "draft" | "published" | "archived";
  featured: boolean;
  displayOrder: number;
  hideRate?: boolean;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  tagline: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  retreatOverview: LocalizedText;
  whyChoose: LocalizedText;
  bestTime: LocalizedText;
  cta: LocalizedText;
  heroImage: string;
  images?: string[];
  highlights: { icon: string; title: LocalizedText; description: LocalizedText }[];
  dailySchedule: { time: string; activity: LocalizedText; description: LocalizedText; icon?: string }[];
  rooms: RetreatRoom[];
  teachers: {
    name: string;
    photo: string;
    experience: string;
    specialization: LocalizedText;
    bio: LocalizedText;
  }[];
  inclusions: LocalizedText[];
  exclusions: LocalizedText[];
  faqs: FaqEntry[];
  reviews: {
    name: string;
    country: string;
    photo: string;
    stars: number;
    review: LocalizedText;
    retreatJoined: string;
  }[];
  galleryYoga?: string[];
  galleryAccommodation?: string[];
  galleryExcursions?: string[];
  galleryFood?: string[];
  galleryBeach?: string[];
  availableDates?: string[];
  isPopular?: boolean;
  isSoldOut?: boolean;
  isUpcoming?: boolean;
  advancedPricing?: {
    enabled?: boolean;
    currency?: string;
    priceDisplayLabel?: LocalizedText;
    pricePeriodLabel?: LocalizedText;
    monthlyPricing?: {
      _id?: string;
      month: LocalizedText;
      year?: string;
      startDate?: string;
      endDate?: string;
      regularPrice: number;
      discountedPrice?: number;
      availableSpots?: number;
      availabilityStatus?: "available" | "limited" | "sold_out";
    }[];
  };
  metaTitle?: LocalizedText;
  metaDescription?: LocalizedText;
  ogImage?: string;
}

export interface Teacher {
  _id: string;
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  image: string;
}

export interface ContactConfig {
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  receptionHours: string;
  googleMapsLink?: string;
}

export interface HomepageData {
  hero?: Record<string, LocalizedText>;
  highlights?: Record<string, LocalizedText>;
  about?: Record<string, LocalizedText>;
  contact?: ContactConfig;
}

export interface GalleryItem {
  _id: string;
  image: string;
  category:
    | "villa-accommodation"
    | "yoga-wellness"
    | "experiences-tours"
    | "food-dining"
    | "nature-surroundings"
    | "events-culture";
  caption: LocalizedText;
  displayOrder: number;
}

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
  whatsappNumber?: string;
  country?: string;
  planningDate?: string;
  flexibleDates?: boolean;
  adults?: number;
  children?: number;
  duration?: string;
  preferredContact?: string;
  interestedIn?: string[];
  preferredAccommodation?: string;
  howFound?: string;
}

export interface ApiListResponse<T> {
  status: string;
  results?: number;
  count?: number;
  data: T[];
}

export interface ApiItemResponse<T> {
  status: string;
  data: T;
}
