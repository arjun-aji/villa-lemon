import React from "react";
import { AlertCircle, Compass, RefreshCw } from "lucide-react";

export const LoadingGrid: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="rounded-2xl bg-white border border-[#E6DDD0] overflow-hidden animate-pulse"
      >
        <div className="aspect-[16/10] bg-[#F2E9D9]" />
        <div className="p-5 space-y-3">
          <div className="h-6 bg-[#F2E9D9] rounded-md w-3/4" />
          <div className="h-4 bg-[#F2E9D9]/70 rounded-md w-full" />
          <div className="pt-2 flex items-center justify-between">
            <div className="h-4 bg-[#F2E9D9] rounded w-1/3" />
            <div className="h-5 bg-[#F2E9D9] rounded w-1/4" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="rounded-2xl bg-white/80 border border-[#E6DDD0] px-6 py-14 text-center max-w-xl mx-auto">
    <div className="w-12 h-12 rounded-full bg-[#F2E9D9] text-[#153E2C] flex items-center justify-center mx-auto mb-4">
      <Compass className="w-6 h-6" />
    </div>
    <h3 className="font-serif text-2xl font-semibold text-[#1F261F]">{title}</h3>
    <p className="text-sm text-[#746F62] mt-2 leading-relaxed">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const ErrorState: React.FC<{
  message: string;
  onRetry?: () => void;
}> = ({ message, onRetry }) => (
  <div className="rounded-2xl bg-white border border-[#B94F28]/25 px-6 py-10 text-center max-w-xl mx-auto">
    <div className="w-12 h-12 rounded-full bg-[#B94F28]/10 text-[#B94F28] flex items-center justify-center mx-auto mb-4">
      <AlertCircle className="w-6 h-6" />
    </div>
    <h3 className="font-serif text-2xl font-semibold text-[#1F261F]">Unable to Load Data</h3>
    <p className="text-sm text-[#746F62] mt-2 leading-relaxed">{message}</p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#153E2C] text-white text-sm font-medium hover:bg-[#0C2D20] transition-colors cursor-pointer"
      >
        <RefreshCw className="w-4 h-4" />
        Try Again
      </button>
    )}
  </div>
);
