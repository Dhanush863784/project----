import React from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  accent?: "forest" | "amber" | "sage" | "slate";
}

const ACCENT_MAP: Record<NonNullable<StatCardProps["accent"]>, string> = {
  forest: "border-l-[#1B4332] bg-white",
  amber: "border-l-[#C89B3C] bg-white",
  sage: "border-l-[#2D6A4F] bg-white",
  slate: "border-l-[#52796F] bg-white",
};

export function StatCard({
  label,
  value,
  helper,
  accent = "forest",
}: StatCardProps) {
  return (
    <div
      className={`rounded-2xl border border-[#E6DFD3] border-l-4 ${ACCENT_MAP[accent]} p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-[#5C6B61]">
        {label}
      </p>
      <p className="mt-2 font-serif text-3xl font-semibold text-[#1A241E]">
        {value}
      </p>
      {helper && <p className="mt-1.5 text-xs text-[#5C6B61]">{helper}</p>}
    </div>
  );
}

