import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Compass, Flower2, Landmark, Palmtree, Waves } from "lucide-react";
import { useScrollTextReveal } from "@/hooks/useTextReveal";

const ESSENCE_ITEMS = [
  { icon: Palmtree, label: "Beaches", to: "/sightseeing" },
  { icon: Waves, label: "Backwaters", to: "/experiences?category=backwaterExperiences" },
  { icon: Landmark, label: "Heritage", to: "/day-trips" },
  { icon: Flower2, label: "Wellness", to: "/yoga-retreats" },
  { icon: Compass, label: "Local Culture", to: "/experiences" },
];

export const NatureHeritageSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollTextReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Photography */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-[#E6DDD0] aspect-[16/10] bg-[#F2E9D9]">
              <img
                src="/images/nature-backwaters.jpg"
                alt="Traditional wooden canoe gliding across serene palm-lined Kerala backwaters"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-6 space-y-5">
            <p data-gsap-text className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B94F28]">
              THE ESSENCE OF KERALA
            </p>
            <h2 data-gsap-text className="font-serif text-3xl sm:text-5xl font-bold text-[#153E2C] leading-tight">
              Kerala Nature &amp; Heritage
            </h2>
            <p data-gsap-text className="text-sm sm:text-base text-[#746F62] leading-relaxed">
              From serene beaches and palm-lined backwaters to ancient temples and vibrant local
              traditions, experience the true spirit of Kerala.
            </p>

            <div className="pt-3 grid grid-cols-3 sm:grid-cols-5 gap-3">
              {ESSENCE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="group flex flex-col items-center text-center p-3 rounded-2xl bg-white/80 hover:bg-white border border-[#E6DDD0] hover:border-[#B94F28]/40 transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#B94F28]/10 text-[#B94F28] flex items-center justify-center mb-2 group-hover:bg-[#B94F28] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <span className="text-xs font-semibold text-[#1F261F] leading-tight">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
