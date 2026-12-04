import React from "react";
import { Search, X } from "lucide-react";

interface PackageSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const PackageSearch: React.FC<PackageSearchProps> = ({
  value,
  onChange,
  placeholder = "Search Varkala cliffs, Jatayu, backwaters, temples...",
}) => {
  return (
    <div className="relative w-full">
      <Search className="w-4 h-4 text-[#746F62] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search packages"
        className="w-full rounded-full bg-white border border-[#E6DDD0] pl-11 pr-10 py-2.5 text-sm text-[#1F261F] placeholder:text-[#746F62]/70 focus:outline-none focus:border-[#153E2C] shadow-2xs"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hover:bg-[#F2E9D9] flex items-center justify-center text-[#746F62] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
