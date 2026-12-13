"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { UserRole } from "@/types";
import { LeafIcon } from "@/components/ui/Icons";

export default function LoginPage() {
  const router = useRouter();
  const { currentUser, isSignedIn, loginAsRole, logout } = useAppState();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [role, setRole] = useState<UserRole>("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");

  const redirectForRole = (targetRole: UserRole) => {
    if (targetRole === "owner") router.push("/owner");
    else if (targetRole === "admin") router.push("/admin");
    else router.push("/profile");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsRole(role, name, email);
    setNotice(
      `${mode === "login" ? "Signed in" : "Registered"} as ${role} (frontend demo).`
    );
    redirectForRole(role);
  };

  const quickDemo = (demoRole: UserRole) => {
    loginAsRole(demoRole);
    redirectForRole(demoRole);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-3xl border border-[#E6DFD3] bg-white shadow-lg md:grid-cols-5">
        <div className="flex flex-col justify-between bg-[#1B4332] p-8 text-white md:col-span-2">
          <div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2D6A4F]">
              <LeafIcon className="h-6 w-6" />
            </span>
            <h1 className="mt-5 font-serif text-3xl font-bold">
              Welcome to CoorgHaven
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#D4E2D9]">
              Access your traveler bookings, manage your coffee estate
              homestay, or explore the tourism admin console using instant
              frontend demo roles.
            </p>
          </div>

          <div className="mt-8 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F4DDA6]">
              One-Click Demo Switch
            </p>
            <button
              type="button"
              onClick={() => quickDemo("customer")}
              className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-left text-xs font-semibold hover:bg-white/20 cursor-pointer"
            >
              Demo Customer (Ananya Rao) →
            </button>
            <button
              type="button"
              onClick={() => quickDemo("owner")}
              className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-left text-xs font-semibold hover:bg-white/20 cursor-pointer"
            >
              Demo Homestay Owner (Bopanna) →
            </button>
            <button
              type="button"
              onClick={() => quickDemo("admin")}
              className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-left text-xs font-semibold hover:bg-white/20 cursor-pointer"
            >
              Demo Admin (Kavya Uthappa) →
            </button>
          </div>
        </div>

        <div className="p-8 md:col-span-3">
          {isSignedIn && (
            <div className="mb-6 flex items-center justify-between rounded-xl border border-[#D4E3D9] bg-[#F2FAF5] px-4 py-3 text-xs">
              <span>
                Active session: <strong>{currentUser.name}</strong> ({currentUser.role})
              </span>
              <button
                type="button"
                onClick={logout}
                className="font-semibold text-[#991B1B] hover:underline cursor-pointer"
              >
                Sign out
              </button>
            </div>
          )}

          <div className="inline-flex rounded-full bg-[#F3EFE6] p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                mode === "login"
                  ? "bg-[#1B4332] text-white"
                  : "text-[#47554C]"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                mode === "register"
                  ? "bg-[#1B4332] text-white"
                  : "text-[#47554C]"
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#47554C]">
                Portal Role
              </label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(["customer", "owner", "admin"] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`rounded-xl border py-2 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                      role === r
                        ? "border-[#1B4332] bg-[#E7F4EC] text-[#1B4332]"
                        : "border-[#DFD7C8] bg-[#FAF7F2] text-[#525E56]"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {mode === "register" && (
              <label className="block">
                <span className="text-xs font-semibold text-[#47554C]">Full Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Siddharth Shetty"
                  className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
                />
              </label>
            )}

            <label className="block">
              <span className="text-xs font-semibold text-[#47554C]">Email Address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-[#47554C]">Password</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 w-full rounded-xl border border-[#DFD7C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
              />
            </label>

            {notice && <p className="text-xs font-medium text-[#1B4332]">{notice}</p>}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#1B4332] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#143325] cursor-pointer"
            >
              {mode === "login" ? "Sign In to Portal" : "Register Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

