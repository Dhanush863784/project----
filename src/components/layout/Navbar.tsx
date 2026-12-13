"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { CloseIcon, LeafIcon, MenuIcon } from "@/components/ui/Icons";

const PUBLIC_LINKS = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/homestays", label: "Homestays" },
  { href: "/bookings", label: "My Bookings" },
];

const PORTAL_LINKS = [
  { href: "/owner", label: "Owner Dashboard" },
  { href: "/admin", label: "Admin Panel" },
];

export function Navbar() {
  const pathname = usePathname();
  const { currentUser, isSignedIn } = useAppState();
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = (href: string) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return `rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
      active
        ? "bg-[#1B4332] text-white"
        : "text-[#2A3830] hover:bg-[#EFE9DC] hover:text-[#1B4332]"
    }`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DFD3] bg-[#FAF7F2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-[#FAF7F2] shadow-xs transition-transform duration-200 group-hover:scale-105">
            <LeafIcon className="h-5 w-5" />
          </span>
          <div>
            <span className="block font-serif text-xl font-bold tracking-tight text-[#1B4332]">
              CoorgHaven
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B7A6F]">
              Kodagu Stays &amp; Trails
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {PUBLIC_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass(item.href)}>
              {item.label}
            </Link>
          ))}
          <span className="mx-2 h-4 w-px bg-[#DFD7C8]" aria-hidden="true" />
          {PORTAL_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass(item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {isSignedIn ? (
            <Link
              href="/profile"
              className="flex items-center gap-2.5 rounded-full border border-[#DFD7C8] bg-white px-3.5 py-1.5 text-sm font-medium text-[#1A241E] transition-all hover:border-[#1B4332] hover:shadow-xs"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2D6A4F] text-xs font-bold text-white">
                {currentUser.name.charAt(0)}
              </span>
              <span className="max-w-[120px] truncate">{currentUser.name}</span>
              <span className="rounded-full bg-[#F3EFE6] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#1B4332]">
                {currentUser.role}
              </span>
            </Link>
          ) : null}
          <Link
            href="/login"
            className="rounded-full bg-[#1B4332] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[#143325] hover:shadow-sm"
          >
            {isSignedIn ? "Switch Account" : "Sign In"}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#DFD7C8] bg-white p-2 text-[#1B4332] lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E6DFD3] bg-[#FAF7F2] px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {[...PUBLIC_LINKS, ...PORTAL_LINKS, { href: "/profile", label: "My Profile" }].map(
              (item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={linkClass(item.href)}
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-[#1B4332] px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              {isSignedIn ? `Account: ${currentUser.name}` : "Sign In / Register"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

