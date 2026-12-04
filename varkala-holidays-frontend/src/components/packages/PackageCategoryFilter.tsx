import React from "react";
import type { PackageCategoryKey } from "@/types/api";

export interface CategoryFilterOption {
  id: PackageCategoryKey | "all";
  label: string;
  count?: number;
}

export const DEFAULT_CATEGORY_OPTIONS: CategoryFilterOption[] = [
  { id: "all", label: "All Packages" },
  { id: "dayTrips", label: "Day Trips" },
  { id: "varkalaSightseeing", label: "Sightseeing" },
  { id: "backwaterExperiences", label: "Backwater" },
  { id: "adventureActivities", label: "Experiences" },
  { id: "varkalaPackages", label: "Multi-Day Packages" },
];

interface PackageCategoryFilterProps {
  activeCategory: PackageCategoryKey | "all";
  onChange: (category: PackageCategoryKey | "all") => void;
  options?: CategoryFilterOption[];
}

export const PackageCategoryFilter: React.FC<PackageCategoryFilterProps> = ({
  activeCategory,
  onChange,
  options = DEFAULT_CATEGORY_OPTIONS,
}) => {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Package Categories">
      {options.map((opt) => {
        const active = activeCategory === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              active
                ? "bg-[#153E2C] text-white shadow-xs"
                : "bg-white text-[#1F261F] border border-[#E6DDD0] hover:border-[#153E2C]/40 hover:bg-[#F2E9D9]/50"
            }`}
          >
            <span>{opt.label}</span>
            {typeof opt.count === "number" && (
              <span className={`ml-1.5 text-[11px] ${active ? "text-white/75" : "text-[#746F62]"}`}>
                ({opt.count})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
