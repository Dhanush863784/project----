"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { COORG_LOCATIONS } from "@/data/coorgData";
import { CalendarIcon, MapPinIcon, SearchIcon, UsersIcon } from "@/components/ui/Icons";

export function HeroSearch() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("2026-12-22");
  const [guests, setGuests] = useState("2");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (checkIn) params.set("checkIn", checkIn);
    if (guests) params.set("guests", guests);
    router.push(`/homestays?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-[#142D22] text-white">
      <div className="absolute inset-0">
        <img
          src="/images/hero-coorg.jpg"
          alt="Misty morning over Coorg coffee plantations and Western Ghats"
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E2219]/75 via-[#142D22]/55 to-[#142D22]/90" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4DDA6] backdrop-blur-sm">
            Scotland of India · Kodagu, Karnataka
          </span>
          <h1 className="mt-5 font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Wake Up in the Mist of Coorg&apos;s Coffee Estates
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E3ECE6] sm:text-lg">
            Explore cascading monsoon waterfalls, heritage Kodava bungalows, and
            quiet timber cottages tucked inside shade-grown spice plantations.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 grid gap-3 rounded-2xl border border-white/20 bg-[#FAF7F2]/95 p-3 text-[#1A241E] shadow-2xl backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4 lg:items-center lg:p-4"
        >
          <label className="flex items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 border border-[#E6DFD3]">
            <MapPinIcon className="h-5 w-5 shrink-0 text-[#1B4332]" />
            <div className="w-full">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6A786E]">
                Destination
              </span>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#1A241E] focus:outline-none"
              >
                <option value="">All Coorg Regions</option>
                {COORG_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <label className="flex items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 border border-[#E6DFD3]">
            <CalendarIcon className="h-5 w-5 shrink-0 text-[#1B4332]" />
            <div className="w-full">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6A786E]">
                Check-in Date
              </span>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#1A241E] focus:outline-none"
              />
            </div>
          </label>

          <label className="flex items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 border border-[#E6DFD3]">
            <UsersIcon className="h-5 w-5 shrink-0 text-[#1B4332]" />
            <div className="w-full">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6A786E]">
                Travelers
              </span>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#1A241E] focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6, 8].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <button
            type="submit"
            className="flex h-full min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#143325] hover:shadow-md cursor-pointer"
          >
            <SearchIcon className="h-4 w-4" />
            <span>Explore Homestays</span>
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center gap-6 text-xs font-medium text-[#D6E3DA]">
          <span>25+ Verified Estate Stays</span>
          <span aria-hidden="true">·</span>
          <span>Authentic Kodava Hospitality</span>
          <span aria-hidden="true">·</span>
          <span>Curated Local Trails</span>
        </div>
      </div>
    </section>
  );
}

