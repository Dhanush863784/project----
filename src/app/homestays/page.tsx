"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { COORG_LOCATIONS, ALL_FACILITIES } from "@/data/coorgData";
import { useAppState } from "@/context/AppStateContext";
import { HomestayCard } from "@/components/home/HomestayCard";
import { SearchIcon } from "@/components/ui/Icons";

function HomestaysListingContent() {
  const searchParams = useSearchParams();
  const { homestays } = useAppState();

  const [query, setQuery] = useState("");
  const [location, setLocation] = useState(searchParams.get("location") ?? "");
  const [minGuests, setMinGuests] = useState(Number(searchParams.get("guests") ?? "1"));
  const [maxPrice, setMaxPrice] = useState(8000);
  const [selectedFacility, setSelectedFacility] = useState("");

  const filtered = homestays.filter((stay) => {
    if (stay.status !== "Approved") return false;
    const matchesLoc = !location || stay.location === location;
    const matchesGuests = stay.maxGuests >= minGuests;
    const matchesPrice = stay.pricePerNight <= maxPrice;
    const matchesFacility =
      !selectedFacility || stay.facilities.includes(selectedFacility);
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      stay.name.toLowerCase().includes(q) ||
      stay.location.toLowerCase().includes(q) ||
      stay.propertyType.toLowerCase().includes(q);
    return (
      matchesLoc &&
      matchesGuests &&
      matchesPrice &&
      matchesFacility &&
      matchesQuery
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6DFD3] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2D6A4F]">
            Curated Accommodations
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#1A241E] sm:text-4xl">
            Coorg Homestays &amp; Estate Villas
          </h1>
          <p className="mt-1.5 text-sm text-[#525E56]">
            Showing {filtered.length} verified stays across Kodagu
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 rounded-2xl border border-[#E6DFD3] bg-white p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7A6F]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search estate name or stay type..."
            className="w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] py-2.5 pl-10 pr-3 text-sm focus:border-[#1B4332] focus:outline-none"
          />
        </div>

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
        >
          <option value="">All Regions</option>
          {COORG_LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select
          value={selectedFacility}
          onChange={(e) => setSelectedFacility(e.target.value)}
          className="rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
        >
          <option value="">All Facilities</option>
          {ALL_FACILITIES.map((fac) => (
            <option key={fac} value={fac}>
              {fac}
            </option>
          ))}
        </select>

        <div className="flex flex-col justify-center">
          <div className="flex justify-between text-xs font-semibold text-[#47554C]">
            <span>Max Price</span>
            <span className="text-[#1B4332]">₹{maxPrice.toLocaleString("en-IN")}</span>
          </div>
          <input
            type="range"
            min={2500}
            max={8000}
            step={200}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="mt-1 accent-[#1B4332]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center">
          <p className="font-serif text-xl font-semibold text-[#1A241E]">
            No homestays match those filters
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setLocation("");
              setMinGuests(1);
              setMaxPrice(8000);
              setSelectedFacility("");
            }}
            className="mt-4 rounded-full bg-[#1B4332] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((stay) => (
            <HomestayCard key={stay.id} homestay={stay} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function HomestaysPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#5C6B61]">
          Loading Coorg homestays...
        </div>
      }
    >
      <HomestaysListingContent />
    </Suspense>
  );
}

