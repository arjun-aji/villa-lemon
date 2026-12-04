import React, { useRef } from "react";
import { Leaf, SlidersHorizontal, Users } from "lucide-react";
import { useScrollTextReveal } from "@/hooks/useTextReveal";

const PILLARS = [
  {
    icon: Leaf,
    title: "Curated Experiences",
    description: "Beaches, backwaters, culture, nature and more.",
  },
  {
    icon: SlidersHorizontal,
    title: "Custom Day Trips",
    description: "Plan your own itinerary with our local support.",
  },
  {
    icon: Users,
    title: "Local & Authentic",
    description: "Real Kerala experiences, with trusted guidance.",
  },
];

export const ValuePropsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollTextReveal(sectionRef);

  return (
    <section ref={sectionRef} className="bg-[#F2E9D9]/70 border-y border-[#E6DDD0]/80 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div data-gsap-text className="lg:col-span-3">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#153E2C] leading-tight">
              Explore Kerala{" "}
              <span className="italic font-semibold text-[#1F261F] block sm:inline lg:block">
                Your Way
              </span>
            </h2>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} data-gsap-text className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FBF5EA] border border-[#E6DDD0] text-[#153E2C] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#1F261F] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#746F62] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
