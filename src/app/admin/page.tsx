"use client";

import React, { useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";

type AdminTab = "analytics" | "customers" | "owners" | "homestays" | "bookings" | "payments";

export default function AdminDashboardPage() {
  const {
    customers,
    owners,
    homestays,
    bookings,
    toggleCustomerStatus,
    toggleOwnerStatus,
    updateHomestay,
    deleteHomestay,
    updateBookingStatus,
  } = useAppState();

  const [tab, setTab] = useState<AdminTab>("analytics");

  const paidTotal = bookings
    .filter((b) => b.paymentStatus === "Paid")
    .reduce((sum, b) => sum + b.totalAmount, 0);
  const pendingTotal = bookings
    .filter((b) => b.paymentStatus === "Pending")
    .reduce((sum, b) => sum + b.totalAmount, 0);
  const refundedTotal = bookings
    .filter((b) => b.paymentStatus === "Refunded")
    .reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-[#142D22] px-6 py-8 text-white sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4DDA6]">
          Platform Governance
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-bold">
          CoorgHaven Admin Control Panel
        </h1>
        <p className="mt-1 text-sm text-[#C7D8CE]">
          Monitor Kodagu bookings, verify homestay owners, manage travelers, and
          track payment settlements.
        </p>
      </div>

      {/* Top KPI Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Customers"
          value={customers.length}
          helper={`${customers.filter((c) => c.status === "Active").length} active accounts`}
          accent="forest"
        />
        <StatCard
          label="Homestay Owners"
          value={owners.length}
          helper={`${owners.filter((o) => o.status === "Verified").length} verified estates`}
          accent="sage"
        />
        <StatCard
          label="Total Properties"
          value={homestays.length}
          helper={`${homestays.filter((h) => h.status === "Pending").length} pending approval`}
          accent="slate"
        />
        <StatCard
          label="Total Booking Volume"
          value={`₹${paidTotal.toLocaleString("en-IN")}`}
          helper={`${bookings.length} total reservations`}
          accent="amber"
        />
      </div>

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-[#E6DFD3] pb-4">
        {(
          [
            { id: "analytics", label: "Analytics" },
            { id: "customers", label: `Customers (${customers.length})` },
            { id: "owners", label: `Owners (${owners.length})` },
            { id: "homestays", label: `Homestays (${homestays.length})` },
            { id: "bookings", label: `Bookings (${bookings.length})` },
            { id: "payments", label: "Payment Overview" },
          ] as { id: AdminTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              tab === item.id
                ? "bg-[#1B4332] text-white"
                : "border border-[#DFD7C8] bg-white text-[#47554C] hover:border-[#1B4332]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Analytics Tab */}
      {tab === "analytics" && (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-6">
            <h2 className="font-serif text-xl font-bold text-[#1A241E]">
              Booking Breakdown by Status
            </h2>
            <div className="mt-5 space-y-3.5">
              {(["Confirmed", "Pending", "Completed", "Cancelled"] as const).map(
                (status) => {
                  const count = bookings.filter((b) => b.status === status).length;
                  const pct = bookings.length
                    ? Math.round((count / bookings.length) * 100)
                    : 0;
                  return (
                    <div key={status}>
                      <div className="flex justify-between text-xs font-semibold">
                        <span>{status}</span>
                        <span>
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#F3EFE6]">
                        <div
                          className="h-full rounded-full bg-[#1B4332]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-6">
            <h2 className="font-serif text-xl font-bold text-[#1A241E]">
              Properties by Coorg Region
            </h2>
            <div className="mt-5 space-y-3">
              {["Madikeri", "Suntikoppa", "Kushalnagar", "Virajpet", "Pollibetta"].map(
                (region) => {
                  const count = homestays.filter((h) => h.location === region).length;
                  return (
                    <div
                      key={region}
                      className="flex items-center justify-between rounded-xl bg-[#FAF7F2] px-4 py-2.5 text-sm"
                    >
                      <span className="font-medium text-[#1A241E]">{region}</span>
                      <span className="rounded-full bg-[#E7F4EC] px-3 py-0.5 text-xs font-bold text-[#1B4332]">
                        {count} {count === 1 ? "stay" : "stays"}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </div>
      )}

      {/* Customers Management */}
      {tab === "customers" && (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E6DFD3] bg-white">
          <table className="min-w-full divide-y divide-[#EFE9DC] text-left text-sm">
            <thead className="bg-[#FAF7F2] text-xs font-semibold uppercase text-[#5C6B61]">
              <tr>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">City</th>
                <th className="px-5 py-3.5">Phone</th>
                <th className="px-5 py-3.5">Joined</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE9DC]">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#1A241E]">{c.name}</p>
                    <p className="text-xs text-[#6B7A6F]">{c.email}</p>
                  </td>
                  <td className="px-5 py-4 text-[#47554C]">{c.city}</td>
                  <td className="px-5 py-4 text-xs text-[#525E56]">{c.phone}</td>
                  <td className="px-5 py-4 text-xs text-[#525E56]">{c.joinedDate}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => toggleCustomerStatus(c.id)}
                      className="rounded-full border border-[#DFD7C8] px-3.5 py-1 text-xs font-semibold text-[#1B4332] hover:bg-[#F3EFE6] cursor-pointer"
                    >
                      {c.status === "Active" ? "Suspend" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Owners Management */}
      {tab === "owners" && (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E6DFD3] bg-white">
          <table className="min-w-full divide-y divide-[#EFE9DC] text-left text-sm">
            <thead className="bg-[#FAF7F2] text-xs font-semibold uppercase text-[#5C6B61]">
              <tr>
                <th className="px-5 py-3.5">Owner</th>
                <th className="px-5 py-3.5">Estate</th>
                <th className="px-5 py-3.5">Location</th>
                <th className="px-5 py-3.5">Properties</th>
                <th className="px-5 py-3.5">Earnings</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE9DC]">
              {owners.map((o) => (
                <tr key={o.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#1A241E]">{o.name}</p>
                    <p className="text-xs text-[#6B7A6F]">{o.email}</p>
                  </td>
                  <td className="px-5 py-4 text-[#3B4A41]">{o.estateName}</td>
                  <td className="px-5 py-4 text-xs text-[#525E56]">{o.location}</td>
                  <td className="px-5 py-4 font-semibold">{o.propertiesCount}</td>
                  <td className="px-5 py-4 font-semibold text-[#1B4332]">
                    ₹{o.totalEarnings.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => toggleOwnerStatus(o.id)}
                      className="rounded-full bg-[#1B4332] px-3.5 py-1 text-xs font-semibold text-white cursor-pointer"
                    >
                      {o.status === "Verified" ? "Set Pending" : "Verify Owner"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Homestays Management */}
      {tab === "homestays" && (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E6DFD3] bg-white">
          <table className="min-w-full divide-y divide-[#EFE9DC] text-left text-sm">
            <thead className="bg-[#FAF7F2] text-xs font-semibold uppercase text-[#5C6B61]">
              <tr>
                <th className="px-5 py-3.5">Homestay</th>
                <th className="px-5 py-3.5">Owner</th>
                <th className="px-5 py-3.5">Region</th>
                <th className="px-5 py-3.5">Rate</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE9DC]">
              {homestays.map((h) => (
                <tr key={h.id}>
                  <td className="px-5 py-4 font-semibold text-[#1A241E]">{h.name}</td>
                  <td className="px-5 py-4 text-[#47554C]">{h.ownerName}</td>
                  <td className="px-5 py-4 text-xs text-[#525E56]">{h.location}</td>
                  <td className="px-5 py-4 font-semibold">
                    ₹{h.pricePerNight.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={h.status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateHomestay(h.id, {
                            status: h.status === "Approved" ? "Pending" : "Approved",
                          })
                        }
                        className="rounded-full bg-[#E7F4EC] px-3 py-1 text-xs font-semibold text-[#1B4332] cursor-pointer"
                      >
                        {h.status === "Approved" ? "Unpublish" : "Approve"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteHomestay(h.id)}
                        className="rounded-full bg-[#FCECEC] px-3 py-1 text-xs font-semibold text-[#991B1B] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Bookings Management */}
      {tab === "bookings" && (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E6DFD3] bg-white">
          <table className="min-w-full divide-y divide-[#EFE9DC] text-left text-sm">
            <thead className="bg-[#FAF7F2] text-xs font-semibold uppercase text-[#5C6B61]">
              <tr>
                <th className="px-5 py-3.5">ID</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Homestay</th>
                <th className="px-5 py-3.5">Dates</th>
                <th className="px-5 py-3.5">Total</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Admin Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE9DC]">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="px-5 py-4 font-semibold text-[#1B4332]">{b.id}</td>
                  <td className="px-5 py-4">{b.customerName}</td>
                  <td className="px-5 py-4 text-[#47554C]">{b.homestayName}</td>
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
                    <select
                      value={b.status}
                      onChange={(e) =>
                        updateBookingStatus(
                          b.id,
                          e.target.value as typeof b.status
                        )
                      }
                      className="rounded-lg border border-[#DFD7C8] bg-[#FAF7F2] px-2.5 py-1 text-xs font-semibold"
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Payment Overview */}
      {tab === "payments" && (
        <div className="mt-8 space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              label="Collected (Paid)"
              value={`₹${paidTotal.toLocaleString("en-IN")}`}
              accent="forest"
            />
            <StatCard
              label="Pending Settlement"
              value={`₹${pendingTotal.toLocaleString("en-IN")}`}
              accent="amber"
            />
            <StatCard
              label="Refunded"
              value={`₹${refundedTotal.toLocaleString("en-IN")}`}
              accent="slate"
            />
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E6DFD3] bg-white">
            <table className="min-w-full divide-y divide-[#EFE9DC] text-left text-sm">
              <thead className="bg-[#FAF7F2] text-xs font-semibold uppercase text-[#5C6B61]">
                <tr>
                  <th className="px-5 py-3.5">Booking Ref</th>
                  <th className="px-5 py-3.5">Guest</th>
                  <th className="px-5 py-3.5">Property</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Payment Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE9DC]">
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td className="px-5 py-4 font-semibold text-[#1B4332]">{b.id}</td>
                    <td className="px-5 py-4">{b.customerName}</td>
                    <td className="px-5 py-4 text-[#47554C]">{b.homestayName}</td>
                    <td className="px-5 py-4 font-semibold">
                      ₹{b.totalAmount.toLocaleString("en-IN")}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={b.paymentStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

