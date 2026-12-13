import React from "react";

interface StatusBadgeProps {
  status: string;
}

const STYLES: Record<string, string> = {
  Confirmed: "bg-[#E7F4EC] text-[#1B4332] border-[#B7DFC7]",
  Approved: "bg-[#E7F4EC] text-[#1B4332] border-[#B7DFC7]",
  Verified: "bg-[#E7F4EC] text-[#1B4332] border-[#B7DFC7]",
  Active: "bg-[#E7F4EC] text-[#1B4332] border-[#B7DFC7]",
  Paid: "bg-[#E7F4EC] text-[#1B4332] border-[#B7DFC7]",
  Completed: "bg-[#EEF2F6] text-[#334155] border-[#CBD5E1]",
  Pending: "bg-[#FEF6E6] text-[#9A6B16] border-[#F4D89D]",
  Cancelled: "bg-[#FCECEC] text-[#991B1B] border-[#F6BABA]",
  Suspended: "bg-[#FCECEC] text-[#991B1B] border-[#F6BABA]",
  Refunded: "bg-[#F3EFE6] text-[#5C5346] border-[#DFD7C8]",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const cls =
    STYLES[status] ?? "bg-[#F3EFE6] text-[#3B423D] border-[#DFD7C8]";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cls}`}
    >
      {status}
    </span>
  );
}

