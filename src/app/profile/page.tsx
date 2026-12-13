"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { CheckIcon } from "@/components/ui/Icons";

export default function ProfilePage() {
  const { currentUser, bookings, updateProfile } = useAppState();
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [city, setCity] = useState(currentUser.city);
  const [saved, setSaved] = useState(false);

  const myBookingsCount = bookings.filter(
    (b) => b.customerId === currentUser.id
  ).length;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, phone, city });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#E6DFD3] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EFE9DC] pb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1B4332] font-serif text-2xl font-bold text-white">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <span className="rounded-full bg-[#E7F4EC] px-2.5 py-0.5 text-[11px] font-semibold uppercase text-[#1B4332]">
                {currentUser.role} Account
              </span>
              <h1 className="mt-1 font-serif text-2xl font-bold text-[#1A241E]">
                {currentUser.name}
              </h1>
              <p className="text-xs text-[#6B7A6F]">
                Member since {currentUser.joinedDate} · {myBookingsCount} stays booked
              </p>
            </div>
          </div>

          <Link
            href="/bookings"
            className="rounded-full border border-[#1B4332] px-5 py-2 text-center text-xs font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-colors"
          >
            View My Bookings
          </Link>
        </div>

        <form onSubmit={handleSave} className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold text-[#47554C]">Full Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#47554C]">Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#47554C]">Phone Number</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-[#47554C]">Home City</span>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
            />
          </label>

          <div className="flex items-center gap-3 sm:col-span-2 pt-2">
            <button
              type="submit"
              className="rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#143325] cursor-pointer"
            >
              Save Profile Changes
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332]">
                <CheckIcon className="h-4 w-4" /> Profile updated (frontend state)
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

