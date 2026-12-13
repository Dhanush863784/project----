"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import React, { Suspense } from "react";
import { useAppState } from "@/context/AppStateContext";
import { HomestayGallery } from "@/components/homestay/HomestayGallery";
import { BookingWidget } from "@/components/homestay/BookingWidget";
import { CheckIcon, MapPinIcon, StarIcon, UsersIcon } from "@/components/ui/Icons";

function HomestayDetailsContent() {
  const params = useParams<{ id: string }>();
  const { homestays } = useAppState();
  const homestay = homestays.find((h) => h.id === params.id);

  if (!homestay) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#1A241E]">
          Homestay Not Found
        </h1>
        <p className="mt-2 text-sm text-[#525E56]">
          The requested Coorg stay could not be found in our catalog.
        </p>
        <Link
          href="/homestays"
          className="mt-6 inline-block rounded-full bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white"
        >
          Back to Homestays
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C6B61]">
        <Link href="/" className="hover:text-[#1B4332]">
          Home
        </Link>
        <span>/</span>
        <Link href="/homestays" className="hover:text-[#1B4332]">
          Homestays
        </Link>
        <span>/</span>
        <span className="text-[#1A241E]">{homestay.name}</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="rounded-full bg-[#E7F4EC] px-3 py-1 text-[#1B4332]">
              {homestay.propertyType}
            </span>
            <span className="inline-flex items-center gap-1 text-[#2D6A4F]">
              <MapPinIcon className="h-3.5 w-3.5" />
              {homestay.location}, Coorg
            </span>
            <span className="inline-flex items-center gap-1 text-[#1A241E]">
              <StarIcon className="h-3.5 w-3.5 text-[#C89B3C]" />
              {homestay.rating.toFixed(1)} ({homestay.reviewCount} reviews)
            </span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-bold text-[#1A241E] sm:text-4xl">
            {homestay.name}
          </h1>
          <p className="mt-2 text-base text-[#525E56]">{homestay.tagline}</p>

          <div className="mt-6">
            <HomestayGallery images={homestay.images} name={homestay.name} />
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-[#E6DFD3] bg-white p-5">
            <div>
              <p className="text-xs text-[#6B7A6F]">Hosted By</p>
              <p className="mt-1 font-semibold text-[#1A241E]">{homestay.ownerName}</p>
            </div>
            <div>
              <p className="text-xs text-[#6B7A6F]">Capacity</p>
              <p className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#1A241E]">
                <UsersIcon className="h-4 w-4 text-[#1B4332]" />
                Up to {homestay.maxGuests} guests
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7A6F]">Rooms</p>
              <p className="mt-1 font-semibold text-[#1A241E]">
                {homestay.bedrooms} Bedrooms
              </p>
            </div>
          </div>

          <section className="mt-8">
            <h2 className="font-serif text-2xl font-bold text-[#1A241E]">
              About This Estate Stay
            </h2>
            <p className="mt-3 leading-relaxed text-[#424E46]">
              {homestay.description}
            </p>
          </section>

          <section className="mt-8">
            <h2 className="font-serif text-2xl font-bold text-[#1A241E]">
              Facilities &amp; Amenities
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {homestay.facilities.map((facility) => (
                <div
                  key={facility}
                  className="flex items-center gap-3 rounded-xl border border-[#E6DFD3] bg-white px-4 py-3 text-sm font-medium text-[#1A241E]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E7F4EC] text-[#1B4332]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{facility}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div>
          <BookingWidget homestay={homestay} />
        </div>
      </div>
    </div>
  );
}

export default function HomestayDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#5C6B61]">
          Loading homestay details...
        </div>
      }
    >
      <HomestayDetailsContent />
    </Suspense>
  );
}

