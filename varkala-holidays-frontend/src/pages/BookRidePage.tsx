import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Car,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Plane,
  Route,
  ShieldCheck,
} from "lucide-react";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { useSeo } from "@/hooks/useSeo";
import { buildWhatsAppUrl, submitRideEnquiry } from "@/services/bookingService";

const RIDE_OPTIONS = [
  {
    id: "Airport Pickup" as const,
    icon: Plane,
    title: "Airport Pickup & Drop",
    desc: "Direct private transfers between Trivandrum (TRV) or Kochi (COK) airports and Varkala.",
  },
  {
    id: "Local Transport" as const,
    icon: MapPin,
    title: "Local Transport",
    desc: "Point-to-point cabs, railway station pickups, cliff transfers and hourly local rides.",
  },
  {
    id: "Sightseeing Rides" as const,
    icon: Route,
    title: "Sightseeing Rides",
    desc: "Comfortable AC sedans, SUVs and tempo travellers with experienced local Kerala drivers.",
  },
];

export const BookRidePage: React.FC = () => {
  const { contact } = useSiteConfig();
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service");

  const [serviceType, setServiceType] = useState<
    "Airport Pickup" | "Local Transport" | "Sightseeing Rides"
  >("Airport Pickup");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [passengers, setPassengers] = useState(2);
  const [vehiclePreference, setVehiclePreference] = useState("AC Sedan (1-4 Guests)");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (
      initialService === "Airport Pickup" ||
      initialService === "Local Transport" ||
      initialService === "Sightseeing Rides"
    ) {
      setServiceType(initialService);
    }
  }, [initialService]);

  useSeo({
    title: "Book a Ride & Kerala Airport Pickup | Varkala Holidays",
    description:
      "Reliable Trivandrum & Kochi airport transfers, local Varkala cabs and private sightseeing rides with trusted drivers.",
    canonicalPath: "/book-a-ride",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await submitRideEnquiry({
        name,
        phone,
        email,
        serviceType,
        pickupLocation,
        dropLocation,
        travelDate,
        passengers,
        vehiclePreference,
        notes,
      });
      setSuccess(true);
      setName("");
      setPhone("");
      setEmail("");
      setPickupLocation("");
      setDropLocation("");
      setNotes("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit your ride enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsapp,
    `Hello Varkala Holidays! I would like to book a ${serviceType}${
      pickupLocation ? ` from ${pickupLocation}` : ""
    }${dropLocation ? ` to ${dropLocation}` : ""}.`
  );

  return (
    <div className="bg-cream-paper min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero */}
        <section className="rounded-3xl bg-[#153E2C] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xl">
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E3974F]">
              <Car className="w-4 h-4" />
              Transfers &amp; Private Cabs
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight">
              Book a Ride with Ease
            </h1>
            <p className="text-sm sm:text-base text-[#F2E9D9]/85 leading-relaxed">
              Seamless Trivandrum &amp; Kochi airport pickups, Varkala local rides and full-day
              sightseeing vehicles operated with reliable local drivers.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#F2E9D9]/80 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#E3974F]" />
              <span>Clean AC vehicles &middot; Flight-tracked airport pickups</span>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[240px]">
            <img
              src="/images/book-ride-kerala.jpg"
              alt="Private SUV transfer on Varkala coastal road"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Service Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RIDE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = serviceType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setServiceType(opt.id)}
                className={`text-left rounded-2xl p-6 border transition-all cursor-pointer ${
                  active
                    ? "bg-[#153E2C] text-white border-[#153E2C] shadow-md"
                    : "bg-white text-[#1F261F] border-[#E6DDD0] hover:border-[#B94F28]/40"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                    active ? "bg-[#E3974F]/20 text-[#E3974F]" : "bg-[#FBF5EA] text-[#B94F28]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-2xl font-bold">{opt.title}</h2>
                <p
                  className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                    active ? "text-[#F2E9D9]/85" : "text-[#746F62]"
                  }`}
                >
                  {opt.desc}
                </p>
              </button>
            );
          })}
        </section>

        {/* Ride Booking Enquiry Form */}
        <section className="rounded-3xl bg-white border border-[#E6DDD0] shadow-md p-6 sm:p-10 max-w-4xl mx-auto">
          {success ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#153E2C]/10 text-[#153E2C] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#153E2C]">
                Ride Enquiry Submitted
              </h2>
              <p className="text-sm text-[#746F62] max-w-md mx-auto">
                Thank you! Our local transport desk has received your ride request and will confirm
                driver and fare details shortly.
              </p>
              <div className="pt-2 flex flex-wrap gap-3 justify-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#153E2C] text-white text-xs font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  Confirm via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="px-5 py-2.5 rounded-full border border-[#E6DDD0] text-xs font-semibold cursor-pointer"
                >
                  Book Another Ride
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E6DDD0]">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-[#153E2C]">
                    Request a {serviceType}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#746F62] mt-0.5">
                    Submitted directly to Villa Lemon’s enquiry desk for fast confirmation.
                  </p>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B94F28] hover:underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  Instant WhatsApp Quote
                </a>
              </div>

              {error && (
                <div className="rounded-xl bg-[#B94F28]/10 border border-[#B94F28]/30 px-4 py-3 text-xs text-[#9B3F1E]">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Pickup Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="e.g. Trivandrum Airport / Varkala Cliff"
                    className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Drop-off Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={dropLocation}
                    onChange={(e) => setDropLocation(e.target.value)}
                    placeholder="e.g. Villa Lemon Varkala / Jatayu / Kochi"
                    className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Travel Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Passengers
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={25}
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Vehicle Preference
                  </label>
                  <select
                    value={vehiclePreference}
                    onChange={(e) => setVehiclePreference(e.target.value)}
                    className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                  >
                    <option value="AC Sedan (1-4 Guests)">AC Sedan (1-4 Guests)</option>
                    <option value="AC SUV / Innova (4-7 Guests)">AC SUV / Innova (4-7 Guests)</option>
                    <option value="Tempo Traveller (8-16 Guests)">Tempo Traveller (8-16 Guests)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                  Flight Number / Pickup Time / Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share flight arrival time, luggage details, or stops..."
                  className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#B94F28] hover:bg-[#9B3F1E] text-white text-sm font-semibold disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                Book a Ride Now
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};
