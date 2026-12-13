import Link from "next/link";
import React from "react";
import { Homestay } from "@/types";
import { MapPinIcon, StarIcon } from "@/components/ui/Icons";

interface HomestayCardProps {
  homestay: Homestay;
}

export function HomestayCard({ homestay }: HomestayCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/homestays/${homestay.id}`} className="relative aspect-[4/3] overflow-hidden bg-[#E9E2D4]">
        <img
          src={homestay.images[0]}
          alt={homestay.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#1B4332] shadow-xs">
          {homestay.propertyType}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D6A4F]">
            <MapPinIcon className="h-3.5 w-3.5" />
            {homestay.location}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A241E]">
            <StarIcon className="h-3.5 w-3.5 text-[#C89B3C]" />
            {homestay.rating.toFixed(1)}
            <span className="font-normal text-[#6B7A6F]">
              ({homestay.reviewCount})
            </span>
          </span>
        </div>

        <Link href={`/homestays/${homestay.id}`} className="mt-2 block">
          <h3 className="font-serif text-xl font-semibold text-[#1A241E] transition-colors group-hover:text-[#1B4332]">
            {homestay.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-sm text-[#525E56]">
          {homestay.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {homestay.facilities.slice(0, 3).map((facility) => (
            <span
              key={facility}
              className="rounded-full bg-[#F3EFE6] px-2.5 py-0.5 text-[11px] font-medium text-[#3C4A41]"
            >
              {facility}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-[#EFE9DC] pt-4">
          <div>
            <span className="font-serif text-2xl font-bold text-[#1B4332]">
              ₹{homestay.pricePerNight.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-[#6B7A6F]"> / night</span>
            <p className="text-[11px] text-[#6B7A6F]">
              Up to {homestay.maxGuests} guests · {homestay.bedrooms} bedrooms
            </p>
          </div>
          <Link
            href={`/homestays/${homestay.id}`}
            className="rounded-full bg-[#1B4332] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#143325]"
          >
            View &amp; Book
          </Link>
        </div>
      </div>
    </article>
  );
}

