import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { AppStateProvider } from "@/context/AppStateContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "CoorgHaven | Kodagu Tourism & Coffee Estate Homestays",
  description:
    "Discover misty Western Ghats landscapes, popular Kodagu attractions, and curated heritage coffee estate homestays across Coorg.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#1A241E]">
        <AppStateProvider>
          <Suspense
            fallback={
              <div className="h-[69px] border-b border-[#E6DFD3] bg-[#FAF7F2]" />
            }
          >
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </AppStateProvider>
      </body>
    </html>
  );
}
