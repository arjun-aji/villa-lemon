import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Car, MapPin, Plane, Route } from "lucide-react";
import { useScrollTextReveal } from "@/hooks/useTextReveal";

const RIDE_SERVICES = [
  { icon: Plane, label: "Airport Pickup" },
  { icon: MapPin, label: "Local Transport" },
  { icon: Route, label: "Sightseeing Rides" },
];

export const BookRideBanner: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollTextReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#153E2C] text-white shadow-xl border border-[#0C2D20]">
          {/* Right-side Kerala road & vehicle photography */}
          <img
            src="/images/book-ride-kerala.jpg"
            alt="Comfortable private SUV on a palm-lined coastal road in Varkala, Kerala"
            loading="lazy"
            className="hidden md:block absolute right-0 top-0 h-full w-3/5 object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#153E2C] via-[#153E2C]/92 to-[#153E2C]/20"
          />

          {/* Mobile top image */}
          <div className="md:hidden h-44 w-full relative overflow-hidden">
            <img
              src="/images/book-ride-kerala.jpg"
              alt="Private cab and airport pickup service in Varkala"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#153E2C] via-[#153E2C]/30 to-transparent" />
          </div>

          <div className="relative z-10 px-6 py-7 sm:px-10 sm:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#E3974F]/18 border border-[#E3974F]/35 text-[#E3974F] flex items-center justify-center shrink-0 mt-1">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <h2 data-gsap-text className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                    Book a Ride with Ease
                  </h2>
                  <p data-gsap-text className="text-sm text-[#F2E9D9]/85 mt-1">
                    Airport transfers, local rides and sightseeing trips in and around Varkala.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {RIDE_SERVICES.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <Link
                      key={svc.label}
                      to={`/book-a-ride?service=${encodeURIComponent(svc.label)}`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-[#FBF5EA] transition-colors backdrop-blur-xs"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#E3974F]" />
                      <span>{svc.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="lg:shrink-0">
              <Link
                to="/book-a-ride"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B94F28] hover:bg-[#9B3F1E] text-white text-sm font-semibold shadow-lg transition-all"
              >
                <span>Book a Ride Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
