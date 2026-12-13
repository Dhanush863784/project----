"use client";

import React, { useState } from "react";
import { DESTINATIONS } from "@/data/coorgData";
import { DestinationCard } from "@/components/home/DestinationCard";
import { SearchIcon } from "@/components/ui/Icons";

const CATEGORIES = ["All", "Waterfall", "Viewpoint", "Wildlife", "Heritage", "Plantation"] as const;

export default function DestinationsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = DESTINATIONS.filter((dest) => {
    const matchesCategory = category === "All" || dest.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      dest.name.toLowerCase().includes(q) ||
      dest.location.toLowerCase().includes(q) ||
      dest.description.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-[#1B4332] px-6 py-10 text-white sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4DDA6]">
          Kodagu Travel Guide
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
          Explore Coorg Destinations
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#D6E3DA] sm:text-base">
          Discover misty mountain ridges, sacred river origins, rainforest
          waterfalls, and spice plantations across Coorg.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C6B61]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Abbey Falls, Madikeri, wildlife..."
              className="w-full rounded-xl bg-white py-2.5 pl-10 pr-4 text-sm text-[#1A241E] placeholder:text-[#7D8B82] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#C89B3C] text-[#142D22]"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center">
          <p className="font-serif text-xl font-semibold text-[#1A241E]">
            No destinations matched your search
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 rounded-full bg-[#1B4332] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      )}
    </div>
  );
}

