"use client";

import React, { createContext, useContext, useState } from "react";
import {
  INITIAL_BOOKINGS,
  INITIAL_HOMESTAYS,
  INITIAL_OWNERS,
  INITIAL_USERS,
} from "@/data/coorgData";
import {
  Booking,
  BookingStatus,
  Homestay,
  OwnerSummary,
  UserProfile,
  UserRole,
} from "@/types";

interface AppStateContextValue {
  currentUser: UserProfile;
  isSignedIn: boolean;
  homestays: Homestay[];
  bookings: Booking[];
  customers: UserProfile[];
  owners: OwnerSummary[];
  loginAsRole: (role: UserRole, customName?: string, customEmail?: string) => void;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<UserProfile, "name" | "phone" | "city" | "email">>) => void;
  createBooking: (booking: Omit<Booking, "id" | "createdAt" | "status" | "paymentStatus">) => Booking;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  addHomestay: (homestay: Omit<Homestay, "id" | "rating" | "reviewCount" | "status">) => Homestay;
  updateHomestay: (id: string, patch: Partial<Homestay>) => void;
  deleteHomestay: (id: string) => void;
  toggleCustomerStatus: (id: string) => void;
  toggleOwnerStatus: (id: string) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

const ROLE_PRESETS: Record<UserRole, UserProfile> = {
  customer: INITIAL_USERS[0],
  owner: {
    id: "owner-1",
    name: "Bopanna Cariappa",
    email: "bopanna@kodavaestates.in",
    phone: "+91 94480 22331",
    city: "Madikeri, Coorg",
    role: "owner",
    joinedDate: "2025-11-10",
    status: "Active",
  },
  admin: {
    id: "admin-1",
    name: "Kavya Uthappa",
    email: "admin@coorghaven.in",
    phone: "+91 8272 224455",
    city: "Madikeri HQ",
    role: "admin",
    joinedDate: "2025-01-01",
    status: "Active",
  },
};

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile>(ROLE_PRESETS.customer);
  const [isSignedIn, setIsSignedIn] = useState<boolean>(true);
  const [homestays, setHomestays] = useState<Homestay[]>(INITIAL_HOMESTAYS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [customers, setCustomers] = useState<UserProfile[]>(INITIAL_USERS);
  const [owners, setOwners] = useState<OwnerSummary[]>(INITIAL_OWNERS);

  const loginAsRole = (role: UserRole, customName?: string, customEmail?: string) => {
    const preset = ROLE_PRESETS[role];
    setCurrentUser({
      ...preset,
      name: customName?.trim() || preset.name,
      email: customEmail?.trim() || preset.email,
    });
    setIsSignedIn(true);
  };

  const logout = () => {
    setIsSignedIn(false);
  };

  const updateProfile = (
    patch: Partial<Pick<UserProfile, "name" | "phone" | "city" | "email">>
  ) => {
    setCurrentUser((prev) => ({ ...prev, ...patch }));
    setCustomers((prev) =>
      prev.map((c) => (c.id === currentUser.id ? { ...c, ...patch } : c))
    );
  };

  const createBooking: AppStateContextValue["createBooking"] = (input) => {
    const newBooking: Booking = {
      ...input,
      id: `CRG-${Math.floor(1050 + Math.random() * 8900)}`,
      status: "Confirmed",
      paymentStatus: "Paid",
      createdAt: "2026-12-13",
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status,
              paymentStatus:
                status === "Cancelled"
                  ? "Refunded"
                  : status === "Confirmed" || status === "Completed"
                    ? "Paid"
                    : b.paymentStatus,
            }
          : b
      )
    );
  };

  const addHomestay: AppStateContextValue["addHomestay"] = (input) => {
    const slug = input.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const created: Homestay = {
      ...input,
      id: `${slug || "coorg-stay"}-${Date.now().toString().slice(-4)}`,
      rating: 4.8,
      reviewCount: 1,
      status: "Approved",
    };
    setHomestays((prev) => [created, ...prev]);
    return created;
  };

  const updateHomestay = (id: string, patch: Partial<Homestay>) => {
    setHomestays((prev) => prev.map((h) => (h.id === id ? { ...h, ...patch } : h)));
  };

  const deleteHomestay = (id: string) => {
    setHomestays((prev) => prev.filter((h) => h.id !== id));
  };

  const toggleCustomerStatus = (id: string) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "Active" ? "Suspended" : "Active" }
          : c
      )
    );
  };

  const toggleOwnerStatus = (id: string) => {
    setOwners((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, status: o.status === "Verified" ? "Pending" : "Verified" }
          : o
      )
    );
  };

  return (
    <AppStateContext.Provider
      value={{
        currentUser,
        isSignedIn,
        homestays,
        bookings,
        customers,
        owners,
        loginAsRole,
        logout,
        updateProfile,
        createBooking,
        updateBookingStatus,
        addHomestay,
        updateHomestay,
        deleteHomestay,
        toggleCustomerStatus,
        toggleOwnerStatus,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}

