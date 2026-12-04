import React from "react";
import { Link } from "react-router-dom";
import { BRAND_NAME, BRAND_SUBTITLE } from "@/config/env";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = "dark" }) => {
  const isLight = variant === "light";

  return (
    <Link to="/" className="inline-flex items-center gap-3 group focus:outline-none">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          isLight ? "bg-[#FBF5EA]/12 ring-1 ring-[#FBF5EA]/25" : "bg-[#153E2C]/8 ring-1 ring-[#153E2C]/15"
        }`}
      >
        <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" aria-hidden="true">
          <circle cx="20" cy="15" r="6" fill="#E3974F" />
          <path
            d="M15 22c1-5 3-8 5-10m0 0c2 2 4 5 5 10m-5-10c-3 1-6 3-8 6m8-6c3 1 6 3 8 6"
            stroke={isLight ? "#FBF5EA" : "#153E2C"}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M7 27c4.5-2 8.5-2 13 0s8.5 2 13 0"
            stroke={isLight ? "#FBF5EA" : "#153E2C"}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M10 31.5c3.5-1.5 6.5-1.5 10 0s6.5 1.5 10 0"
            stroke="#B94F28"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-[21px] sm:text-[23px] font-bold tracking-tight ${
            isLight ? "text-[#FBF5EA]" : "text-[#153E2C]"
          }`}
        >
          {BRAND_NAME}
        </span>
        <span
          className={`text-[9.5px] font-semibold tracking-[0.22em] uppercase mt-1 ${
            isLight ? "text-[#E6DDD0]/80" : "text-[#746F62]"
          }`}
        >
          {BRAND_SUBTITLE}
        </span>
      </div>
    </Link>
  );
};
