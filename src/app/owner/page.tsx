"use client";

import Link from "next/link";
import React, { useState } from "react";
import { ALL_FACILITIES, COORG_LOCATIONS } from "@/data/coorgData";
import { useAppState } from "@/context/AppStateContext";
import { Homestay } from "@/types";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";

const DEFAULT_FORM = {
  name: "",
  tagline: "",
  location: "Madikeri",
  pricePerNight: 4500,
  maxGuests: 4,
  bedrooms: 2,
  propertyType: "Coffee Estate Villa" as Homestay["propertyType"],
  description: "",
  facilities: ["Coffee Estate Walk", "Homemade Kodava Cuisine"] as string[],
};

const MONTHLY_EARNINGS = [
  { month: "Jul", amount: 24500 },
  { month: "Aug", amount: 31200 },
  { month: "Sep", amount: 28800 },
  { month: "Oct", amount: 42000 },
  { month: "Nov", amount: 53400 },
  { month: "Dec", amount: 64200 },
];

export default function OwnerDashboardPage() {
  const {
    homestays,
    bookings,
    addHomestay,
    updateHomestay,
    deleteHomestay,
    updateBookingStatus,
  } = useAppState();

  const ownerId = "owner-1";
  const myProperties = homestays.filter((h) => h.ownerId === ownerId);
  const myBookings = bookings.filter((b) => b.ownerId === ownerId);

  const totalEarnings = myBookings
    .filter((b) => b.status !== "Cancelled")
    .reduce((sum, b) => sum + b.totalAmount, 0);

  const [activeTab, setActiveTab] = useState<"overview" | "properties" | "bookings" | "earnings">("overview");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [previewImages, setPreviewImages] = useState<string[]>(["/images/homestay-heritage.jpg"]);
  const [formBanner, setFormBanner] = useState("");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const urls = Array.from(files).map((file) => URL.createObjectURL(file));
    setPreviewImages((prev) => [...urls, ...prev].slice(0, 5));
  };

  const toggleFacility = (fac: string) => {
    setForm((prev) => ({
      ...prev,
      facilities: prev.facilities.includes(fac)
        ? prev.facilities.filter((f) => f !== fac)
        : [...prev.facilities, fac],
    }));
  };

  const startEdit = (stay: Homestay) => {
    setEditingId(stay.id);
    setForm({
      name: stay.name,
      tagline: stay.tagline,
      location: stay.location,
      pricePerNight: stay.pricePerNight,
      maxGuests: stay.maxGuests,
      bedrooms: stay.bedrooms,
      propertyType: stay.propertyType,
      description: stay.description,
      facilities: stay.facilities,
    });
    setPreviewImages(stay.images);
    setActiveTab("properties");
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(DEFAULT_FORM);
    setPreviewImages(["/images/homestay-heritage.jpg"]);
  };

  const handlePropertySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateHomestay(editingId, {
        ...form,
        images: previewImages,
      });
      setFormBanner(`Updated "${form.name}" successfully.`);
      resetForm();
    } else {
      addHomestay({
        ...form,
        ownerId,
        ownerName: "Bopanna Cariappa",
        images: previewImages,
        featured: false,
      });
      setFormBanner(`Added "${form.name}" to your Coorg listings.`);
      resetForm();
    }
    setTimeout(() => setFormBanner(""), 3500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-[#1B4332] px-6 py-8 text-white sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4DDA6]">
            Host Workspace
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-bold">
            Homestay Owner Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#D4E2D9]">
            Welcome back, Bopanna Cariappa · Manage your Coorg estate stays,
            bookings &amp; earnings
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            resetForm();
            setActiveTab("properties");
          }}
          className="self-start rounded-full bg-[#C89B3C] px-5 py-2.5 text-xs font-bold text-[#142D22] transition-colors hover:bg-[#d9ad4e] cursor-pointer sm:self-auto"
        >
          + Add New Homestay
        </button>
      </div>

      {/* Sub-navigation */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-[#E6DFD3] pb-4">
        {(
          [
            { id: "overview", label: "Overview" },
            { id: "properties", label: `My Properties (${myProperties.length})` },
            { id: "bookings", label: `Manage Bookings (${myBookings.length})` },
            { id: "earnings", label: "Earnings Overview" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === tab.id
                ? "bg-[#1B4332] text-white"
                : "border border-[#DFD7C8] bg-white text-[#47554C] hover:border-[#1B4332]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* KPI Metrics */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Properties"
          value={myProperties.length}
          helper="Active estate listings"
          accent="forest"
        />
        <StatCard
          label="Total Bookings"
          value={myBookings.length}
          helper={`${myBookings.filter((b) => b.status === "Pending").length} awaiting approval`}
          accent="sage"
        />
        <StatCard
          label="Booking Revenue"
          value={`₹${totalEarnings.toLocaleString("en-IN")}`}
          helper="Confirmed & completed stays"
          accent="amber"
        />
        <StatCard
          label="Avg Estate Rating"
          value="4.85 ★"
          helper="Across 222 guest reviews"
          accent="slate"
        />
      </div>

      {/* Overview */}
      {activeTab === "overview" && (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-[#1A241E]">
                Recent Booking Requests
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab("bookings")}
                className="text-xs font-semibold text-[#1B4332] hover:underline cursor-pointer"
              >
                View all →
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {myBookings.slice(0, 4).map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between rounded-xl border border-[#EFE9DC] bg-[#FAF7F2] p-3.5 text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#1A241E]">{b.customerName}</p>
                    <p className="text-xs text-[#5C6B61]">
                      {b.homestayName} · {b.checkIn} ({b.nights}n)
                    </p>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={b.status} />
                    <p className="mt-1 text-xs font-bold text-[#1B4332]">
                      ₹{b.totalAmount.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-[#1A241E]">
                Your Active Homestays
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab("properties")}
                className="text-xs font-semibold text-[#1B4332] hover:underline cursor-pointer"
              >
                Manage →
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {myProperties.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#EFE9DC] bg-[#FAF7F2] p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-14 w-16 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-semibold text-[#1A241E]">{p.name}</p>
                      <p className="text-xs text-[#5C6B61]">
                        {p.location} · ₹{p.pricePerNight.toLocaleString("en-IN")}/night
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Properties Add/Edit/Delete */}
      {activeTab === "properties" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-5">
          <form
            onSubmit={handlePropertySubmit}
            className="rounded-2xl border border-[#E6DFD3] bg-white p-6 lg:col-span-2"
          >
            <h2 className="font-serif text-xl font-bold text-[#1A241E]">
              {editingId ? "Edit Homestay Listing" : "Add New Homestay"}
            </h2>
            <p className="mt-1 text-xs text-[#6B7A6F]">
              All updates reflect immediately in the frontend catalog.
            </p>

            {formBanner && (
              <div className="mt-3 rounded-xl border border-[#B7DFC7] bg-[#E7F4EC] px-3.5 py-2 text-xs font-semibold text-[#1B4332]">
                {formBanner}
              </div>
            )}

            <div className="mt-4 space-y-3.5">
              <label className="block">
                <span className="text-xs font-semibold text-[#47554C]">Property Name</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Misty Valley Pepper Villa"
                  className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-[#47554C]">Short Tagline</span>
                <input
                  type="text"
                  required
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  placeholder="Scenic plantation retreat near Abbey Falls"
                  className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs font-semibold text-[#47554C]">Region</span>
                  <select
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm"
                  >
                    {COORG_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-[#47554C]">Type</span>
                  <select
                    value={form.propertyType}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        propertyType: e.target.value as Homestay["propertyType"],
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm"
                  >
                    <option value="Heritage Bungalow">Heritage Bungalow</option>
                    <option value="Coffee Estate Villa">Coffee Estate Villa</option>
                    <option value="Forest Cottage">Forest Cottage</option>
                    <option value="Riverside Retreat">Riverside Retreat</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <label className="block">
                  <span className="text-xs font-semibold text-[#47554C]">Price (₹)</span>
                  <input
                    type="number"
                    min={1000}
                    required
                    value={form.pricePerNight}
                    onChange={(e) =>
                      setForm({ ...form, pricePerNight: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-[#47554C]">Guests</span>
                  <input
                    type="number"
                    min={1}
                    max={16}
                    value={form.maxGuests}
                    onChange={(e) =>
                      setForm({ ...form, maxGuests: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-[#47554C]">Bedrooms</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={form.bedrooms}
                    onChange={(e) =>
                      setForm({ ...form, bedrooms: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-semibold text-[#47554C]">Description</span>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe the estate surroundings, cuisine, and host experience..."
                  className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
                />
              </label>

              <div>
                <span className="text-xs font-semibold text-[#47554C]">Facilities</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {ALL_FACILITIES.map((fac) => {
                    const active = form.facilities.includes(fac);
                    return (
                      <button
                        key={fac}
                        type="button"
                        onClick={() => toggleFacility(fac)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? "bg-[#1B4332] text-white"
                            : "bg-[#F3EFE6] text-[#47554C]"
                        }`}
                      >
                        {fac}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-[#47554C]">
                  Upload Property Images (Frontend Preview)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="mt-1.5 block w-full text-xs text-[#525E56] file:mr-3 file:rounded-full file:border-0 file:bg-[#E7F4EC] file:px-3.5 file:py-1.5 file:text-xs file:font-semibold file:text-[#1B4332] hover:file:bg-[#d5ecde]"
                />
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {previewImages.map((src, i) => (
                    <img
                      key={`${src}-${i}`}
                      src={src}
                      alt={`Property preview ${i + 1}`}
                      className="h-14 w-18 rounded-lg border border-[#E6DFD3] object-cover"
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#1B4332] py-2.5 text-sm font-semibold text-white hover:bg-[#143325] cursor-pointer"
                >
                  {editingId ? "Save Changes" : "Publish Homestay"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-xl border border-[#DFD7C8] px-4 py-2.5 text-xs font-semibold text-[#47554C] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>

          <div className="space-y-4 lg:col-span-3">
            <h2 className="font-serif text-xl font-bold text-[#1A241E]">
              Listed Properties ({myProperties.length})
            </h2>
            {myProperties.map((stay) => (
              <div
                key={stay.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E6DFD3] bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={stay.images[0]}
                    alt={stay.name}
                    className="h-20 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={stay.status} />
                      <span className="text-xs font-medium text-[#5C6B61]">
                        {stay.location} · {stay.propertyType}
                      </span>
                    </div>
                    <h3 className="mt-1 font-serif text-lg font-bold text-[#1A241E]">
                      {stay.name}
                    </h3>
                    <p className="text-xs text-[#525E56]">
                      ₹{stay.pricePerNight.toLocaleString("en-IN")}/night · Up to{" "}
                      {stay.maxGuests} guests
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/homestays/${stay.id}`}
                    className="rounded-full border border-[#DFD7C8] px-3.5 py-1.5 text-xs font-semibold text-[#1A241E] hover:border-[#1B4332]"
                  >
                    Preview
                  </Link>
                  <button
                    type="button"
                    onClick={() => startEdit(stay)}
                    className="rounded-full bg-[#E7F4EC] px-3.5 py-1.5 text-xs font-semibold text-[#1B4332] cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteHomestay(stay.id)}
                    className="rounded-full bg-[#FCECEC] px-3.5 py-1.5 text-xs font-semibold text-[#991B1B] cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Manage Bookings */}
      {activeTab === "bookings" && (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E6DFD3] bg-white">
          <table className="min-w-full divide-y divide-[#EFE9DC] text-left text-sm">
            <thead className="bg-[#FAF7F2] text-xs font-semibold uppercase tracking-wider text-[#5C6B61]">
              <tr>
                <th className="px-5 py-3.5">Booking ID</th>
                <th className="px-5 py-3.5">Guest</th>
                <th className="px-5 py-3.5">Homestay</th>
                <th className="px-5 py-3.5">Stay Dates</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE9DC]">
              {myBookings.map((b) => (
                <tr key={b.id} className="hover:bg-[#FAF7F2]/60">
                  <td className="px-5 py-4 font-semibold text-[#1B4332]">{b.id}</td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-[#1A241E]">{b.customerName}</p>
                    <p className="text-xs text-[#6B7A6F]">{b.guests} guests</p>
                  </td>
                  <td className="px-5 py-4 text-[#3B4A41]">{b.homestayName}</td>
                  <td className="px-5 py-4 text-xs text-[#525E56]">
                    {b.checkIn} → {b.checkOut}
                  </td>
                  <td className="px-5 py-4 font-semibold">
                    ₹{b.totalAmount.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      {b.status === "Pending" && (
                        <button
                          type="button"
                          onClick={() => updateBookingStatus(b.id, "Confirmed")}
                          className="rounded-full bg-[#1B4332] px-3 py-1 text-xs font-semibold text-white cursor-pointer"
                        >
                          Confirm
                        </button>
                      )}
                      {b.status === "Confirmed" && (
                        <button
                          type="button"
                          onClick={() => updateBookingStatus(b.id, "Completed")}
                          className="rounded-full bg-[#2D6A4F] px-3 py-1 text-xs font-semibold text-white cursor-pointer"
                        >
                          Complete
                        </button>
                      )}
                      {b.status !== "Cancelled" && b.status !== "Completed" && (
                        <button
                          type="button"
                          onClick={() => updateBookingStatus(b.id, "Cancelled")}
                          className="rounded-full border border-[#F2B8B5] px-3 py-1 text-xs font-semibold text-[#991B1B] cursor-pointer"
                        >
                          Decline
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Earnings Overview */}
      {activeTab === "earnings" && (
        <div className="mt-8 rounded-2xl border border-[#E6DFD3] bg-white p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1A241E]">
                Monthly Estate Earnings (2026)
              </h2>
              <p className="text-sm text-[#525E56]">
                Mock payout trend across peak monsoon &amp; winter coffee seasons
              </p>
            </div>
            <p className="font-serif text-2xl font-bold text-[#1B4332]">
              ₹{MONTHLY_EARNINGS.reduce((s, m) => s + m.amount, 0).toLocaleString("en-IN")}{" "}
              <span className="text-xs font-sans font-normal text-[#6B7A6F]">
                (6-month total)
              </span>
            </p>
          </div>

          <div className="mt-8 grid grid-cols-6 items-end gap-4 h-56 rounded-2xl bg-[#FAF7F2] p-6 border border-[#EFE9DC]">
            {MONTHLY_EARNINGS.map((item) => {
              const heightPct = Math.round((item.amount / 65000) * 100);
              return (
                <div key={item.month} className="flex h-full flex-col items-center justify-end gap-2">
                  <span className="text-[11px] font-semibold text-[#1B4332]">
                    ₹{Math.round(item.amount / 1000)}k
                  </span>
                  <div
                    className="w-full max-w-[44px] rounded-t-xl bg-[#2D6A4F] transition-all hover:bg-[#1B4332]"
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-xs font-semibold text-[#5C6B61]">
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

