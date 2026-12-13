"use client";

import Link from "next/link";
import React from "react";
import { useAppState } from "@/context/AppStateContext";
import { HomestayCard } from "@/components/home/HomestayCard";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function FeaturedHomestays() {
  const { homestays } = useAppState();
  const featured = homestays
    .filter((h) => h.status === "Approved")
    .slice(0, 3);

  return (
    <section className="bg-[#F3EFE6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2D6A4F]">
              Handpicked Stays
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1A241E] sm:text-4xl">
              Featured Coorg Homestays
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#525E56] sm:text-base">
              Stay with local Kodava families inside working coffee, pepper, and
              cardamom plantations.
            </p>
          </div>
          <Link
            href="/homestays"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#1B4332] px-5 py-2.5 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
          >
            <span>Browse All Homestays</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((stay) => (
            <HomestayCard key={stay.id} homestay={stay} />
          ))}
        </div>
      </div>
    </section>
  );
}

