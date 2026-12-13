import Link from "next/link";
import React from "react";
import { Destination } from "@/types";
import { MapPinIcon } from "@/components/ui/Icons";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E2D4]">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-[#142D22]/85 px-3 py-1 text-xs font-semibold text-[#FAF7F2] backdrop-blur-xs">
          {destination.category}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#5C6B61]">
          <span className="inline-flex items-center gap-1 text-[#1B4332]">
            <MapPinIcon className="h-3.5 w-3.5" />
            {destination.location}
          </span>
          <span>{destination.distanceFromMadikeri} from Madikeri</span>
        </div>

        <h3 className="mt-2 font-serif text-xl font-semibold text-[#1A241E]">
          {destination.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#525E56]">
          {destination.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {destination.highlights.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#F3EFE6] px-2.5 py-0.5 text-[11px] font-medium text-[#3C4A41]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#EFE9DC] pt-3.5 text-xs">
          <span className="text-[#5C6B61]">
            Best: <strong className="text-[#1A241E]">{destination.bestTime}</strong>
          </span>
          <Link
            href={`/homestays?location=${encodeURIComponent(destination.location)}`}
            className="font-semibold text-[#1B4332] hover:underline"
          >
            Stays nearby →
          </Link>
        </div>
      </div>
    </article>
  );
}

