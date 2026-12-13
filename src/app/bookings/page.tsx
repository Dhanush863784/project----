"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CalendarIcon, MapPinIcon } from "@/components/ui/Icons";

export default function MyBookingsPage() {
  const { bookings, currentUser, updateBookingStatus } = useAppState();
  const [filter, setFilter] = useState<string>("All");

  const myBookings = bookings.filter(
    (b) =>
      b.customerId === currentUser.id ||
      b.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
  );

  const visible = myBookings.filter(
    (b) => filter === "All" || b.status === filter
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6DFD3] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2D6A4F]">
            Traveler Trips
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#1A241E]">
            My Coorg Bookings
          </h1>
          <p className="mt-1 text-sm text-[#525E56]">
            Signed in as {currentUser.name} · {myBookings.length} total reservations
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", "Confirmed", "Pending", "Completed", "Cancelled"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                filter === tab
                  ? "bg-[#1B4332] text-white"
                  : "border border-[#DFD7C8] bg-white text-[#47554C]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center">
          <p className="font-serif text-xl font-semibold text-[#1A241E]">
            No bookings found in this category
          </p>
          <Link
            href="/homestays"
            className="mt-4 inline-block rounded-full bg-[#1B4332] px-6 py-2.5 text-xs font-semibold text-white"
          >
            Explore Homestays
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {visible.map((booking) => (
            <div
              key={booking.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E6DFD3] bg-white p-5 shadow-xs sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <img
                  src={booking.homestayImage}
                  alt={booking.homestayName}
                  className="h-24 w-28 shrink-0 rounded-xl object-cover bg-[#E9E2D4]"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#6B7A6F]">
                      {booking.id}
                    </span>
                    <StatusBadge status={booking.status} />
                    <StatusBadge status={booking.paymentStatus} />
                  </div>
                  <Link
                    href={`/homestays/${booking.homestayId}`}
                    className="mt-1.5 block font-serif text-xl font-semibold text-[#1A241E] hover:text-[#1B4332]"
                  >
                    {booking.homestayName}
                  </Link>
                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-[#525E56]">
                    <span className="inline-flex items-center gap-1">
                      <MapPinIcon className="h-3.5 w-3.5 text-[#1B4332]" />
                      {booking.homestayLocation}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarIcon className="h-3.5 w-3.5 text-[#1B4332]" />
                      {booking.checkIn} → {booking.checkOut} ({booking.nights} nights)
                    </span>
                    <span>{booking.guests} guests</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[#EFE9DC] pt-4 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                <div className="text-left sm:text-right">
                  <p className="text-xs text-[#6B7A6F]">Total Amount</p>
                  <p className="font-serif text-2xl font-bold text-[#1B4332]">
                    ₹{booking.totalAmount.toLocaleString("en-IN")}
                  </p>
                </div>
                {(booking.status === "Confirmed" || booking.status === "Pending") && (
                  <button
                    type="button"
                    onClick={() => updateBookingStatus(booking.id, "Cancelled")}
                    className="rounded-full border border-[#F2B8B5] px-4 py-1.5 text-xs font-semibold text-[#991B1B] transition-colors hover:bg-[#FCECEC] cursor-pointer"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

