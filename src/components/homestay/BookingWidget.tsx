"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Homestay } from "@/types";
import { useAppState } from "@/context/AppStateContext";
import { CheckIcon } from "@/components/ui/Icons";

interface BookingWidgetProps {
  homestay: Homestay;
}

export function BookingWidget({ homestay }: BookingWidgetProps) {
  const { currentUser, createBooking } = useAppState();
  const [checkIn, setCheckIn] = useState("2026-12-24");
  const [checkOut, setCheckOut] = useState("2026-12-27");
  const [guests, setGuests] = useState(Math.min(2, homestay.maxGuests));
  const [guestName, setGuestName] = useState(currentUser.name);
  const [guestEmail, setGuestEmail] = useState(currentUser.email);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const rawDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const nights = Number.isFinite(rawDays) && rawDays > 0 ? rawDays : 1;
  const subtotal = nights * homestay.pricePerNight;
  const ecoFee = Math.round(subtotal * 0.05);
  const totalAmount = subtotal + ecoFee;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createBooking({
      homestayId: homestay.id,
      homestayName: homestay.name,
      homestayLocation: homestay.location,
      homestayImage: homestay.images[0] ?? "/images/homestay-heritage.jpg",
      customerId: currentUser.id,
      customerName: guestName.trim() || currentUser.name,
      customerEmail: guestEmail.trim() || currentUser.email,
      ownerId: homestay.ownerId,
      checkIn,
      checkOut,
      guests,
      nights,
      totalAmount,
    });
    setConfirmedId(created.id);
  };

  if (confirmedId) {
    return (
      <div className="rounded-2xl border border-[#B7DFC7] bg-[#F2FAF5] p-6 shadow-sm">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1B4332] text-white">
          <CheckIcon className="h-5 w-5" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-bold text-[#1A241E]">
          Booking Confirmed!
        </h3>
        <p className="mt-2 text-sm text-[#3B4A41]">
          Reservation <strong className="text-[#1B4332]">{confirmedId}</strong> at{" "}
          <strong>{homestay.name}</strong> has been added to your bookings.
        </p>
        <div className="mt-4 rounded-xl bg-white p-4 text-xs space-y-1.5 border border-[#DFECE4]">
          <div className="flex justify-between">
            <span className="text-[#5C6B61]">Dates</span>
            <span className="font-semibold">
              {checkIn} → {checkOut} ({nights} nights)
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5C6B61]">Guests</span>
            <span className="font-semibold">{guests}</span>
          </div>
          <div className="flex justify-between border-t border-[#EFE9DC] pt-2 text-sm font-bold text-[#1B4332]">
            <span>Total Paid (Mock)</span>
            <span>₹{totalAmount.toLocaleString("en-IN")}</span>
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-2.5">
          <Link
            href="/bookings"
            className="rounded-xl bg-[#1B4332] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[#143325]"
          >
            View My Bookings
          </Link>
          <button
            type="button"
            onClick={() => setConfirmedId(null)}
            className="rounded-xl border border-[#D4DDD7] bg-white px-4 py-2.5 text-xs font-semibold text-[#1B4332] cursor-pointer"
          >
            Make Another Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleBook}
      className="sticky top-24 rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-md"
    >
      <div className="flex items-baseline justify-between border-b border-[#EFE9DC] pb-4">
        <div>
          <span className="font-serif text-3xl font-bold text-[#1B4332]">
            ₹{homestay.pricePerNight.toLocaleString("en-IN")}
          </span>
          <span className="text-sm text-[#6B7A6F]"> / night</span>
        </div>
        <span className="text-xs font-semibold text-[#2D6A4F]">
          Max {homestay.maxGuests} guests
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <label className="block">
          <span className="text-xs font-semibold text-[#47554C]">Check-in</span>
          <input
            type="date"
            required
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-[#47554C]">Check-out</span>
          <input
            type="date"
            required
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-3 grid gap-3">
        <label className="block">
          <span className="text-xs font-semibold text-[#47554C]">Guests</span>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
          >
            {Array.from({ length: homestay.maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-[#47554C]">Primary Guest Name</span>
          <input
            type="text"
            required
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-[#47554C]">Email for Confirmation</span>
          <input
            type="email"
            required
            value={guestEmail}
            onChange={(e) => setGuestEmail(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-5 space-y-2 rounded-xl bg-[#FAF7F2] p-4 text-sm">
        <div className="flex justify-between text-[#525E56]">
          <span>
            ₹{homestay.pricePerNight.toLocaleString("en-IN")} × {nights}{" "}
            {nights === 1 ? "night" : "nights"}
          </span>
          <span>₹{subtotal.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between text-[#525E56]">
          <span>Estate conservation &amp; service fee (5%)</span>
          <span>₹{ecoFee.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between border-t border-[#E6DFD3] pt-2 font-bold text-[#1A241E]">
          <span>Total</span>
          <span>₹{totalAmount.toLocaleString("en-IN")}</span>
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-xl bg-[#1B4332] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#143325] cursor-pointer"
      >
        Reserve Homestay Now
      </button>
      <p className="mt-2.5 text-center text-[11px] text-[#6B7A6F]">
        Frontend demo booking — instant confirmation with mock payment
      </p>
    </form>
  );
}

