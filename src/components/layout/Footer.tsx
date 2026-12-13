import Link from "next/link";
import React from "react";
import { LeafIcon, MapPinIcon } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="border-t border-[#D8D0C1] bg-[#142D22] text-[#E6ECE8]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2D6A4F] text-white">
                <LeafIcon className="h-5 w-5" />
              </span>
              <span className="font-serif text-xl font-bold text-white">
                CoorgHaven
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B9C8BE]">
              Curated coffee estate homestays, misty hilltop escapes, and
              authentic Kodagu travel experiences across Madikeri, Kushalnagar,
              Virajpet, and Pollibetta.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#D8B463]">
              <MapPinIcon className="h-4 w-4" />
              <span>Madikeri, Kodagu District, Karnataka 571201</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D8B463]">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#C7D4CC]">
              <li>
                <Link href="/destinations" className="hover:text-white transition-colors">
                  Popular Attractions
                </Link>
              </li>
              <li>
                <Link href="/homestays" className="hover:text-white transition-colors">
                  Coffee Estate Stays
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-white transition-colors">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-white transition-colors">
                  Traveler Profile
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D8B463]">
              Portals
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#C7D4CC]">
              <li>
                <Link href="/owner" className="hover:text-white transition-colors">
                  Homestay Owner Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Tourism Admin Panel
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Login &amp; Registration
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#244737] pt-6 text-xs text-[#9DB0A4] sm:flex-row sm:items-center">
          <p>© 2026 CoorgHaven Tourism Platform. Frontend UI Prototype.</p>
          <p>Forest Green · Cream · Coffee Estate Heritage</p>
        </div>
      </div>
    </footer>
  );
}

