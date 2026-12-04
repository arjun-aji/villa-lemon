import React from "react";
import { PackageCard } from "@/components/packages/PackageCard";
import type { PackageItem } from "@/types/api";

interface PackageGridProps {
  packages: PackageItem[];
  showDescription?: boolean;
}

export const PackageGrid: React.FC<PackageGridProps> = ({
  packages,
  showDescription = false,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {packages.map((pkg) => (
        <PackageCard key={pkg._id || pkg.slug} pkg={pkg} showDescription={showDescription} />
      ))}
    </div>
  );
};
