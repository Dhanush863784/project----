import Link from "next/link";
import { DESTINATIONS, COORG_LOCATIONS } from "@/data/coorgData";
import { HeroSearch } from "@/components/home/HeroSearch";
import { DestinationCard } from "@/components/home/DestinationCard";
import { FeaturedHomestays } from "@/components/home/FeaturedHomestays";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";

const EXPERIENCES = [
  {
    title: "Bean-to-Cup Estate Walks",
    description:
      "Stroll shaded Arabica trails with estate growers and taste single-origin Kodagu filter coffee roasted fresh.",
  },
  {
    title: "Authentic Kodava Dining",
    description:
      "Savor home-cooked Pandi Curry, Kadambuttu, bamboo shoot stir-fries, and wild Coorg honey.",
  },
  {
    title: "Misty Peaks & Waterfalls",
    description:
      "Sunrise jeep rides to Mandalpatti ridges, Abbey Falls mist, and calm Kaveri riverbanks at Dubare.",
  },
];

export default function HomePage() {
  return (
    <div>
      <HeroSearch />

      {/* Regional quick links */}
      <section className="border-b border-[#E6DFD3] bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5C6B61]">
            Explore by Coorg Region:
          </span>
          <div className="flex flex-wrap gap-2">
            {COORG_LOCATIONS.map((region) => (
              <Link
                key={region}
                href={`/homestays?location=${encodeURIComponent(region)}`}
                className="rounded-full border border-[#DFD7C8] bg-[#FAF7F2] px-3.5 py-1 text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-white"
              >
                {region}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Tourist Attractions */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2D6A4F]">
              Must-Visit Places
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1A241E] sm:text-4xl">
              Popular Attractions in Kodagu
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#525E56] sm:text-base">
              From roaring rainforest waterfalls to golden sunset cliffs above
              the Western Ghats.
            </p>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#1B4332] px-5 py-2.5 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
          >
            <span>All Destinations</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.slice(0, 3).map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </section>

      {/* Featured Homestays */}
      <FeaturedHomestays />

      {/* Why Coorg + Portal Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2D6A4F]">
              The Kodagu Experience
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1A241E] sm:text-4xl">
              Slow Mornings, Spice Trails &amp; Warm Hospitality
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525E56] sm:text-base">
              Every stay on CoorgHaven is rooted in local heritage—connect
              directly with plantation hosts, plan attraction itineraries, and
              manage trips effortlessly.
            </p>

            <div className="mt-7 space-y-4">
              {EXPERIENCES.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-3.5 rounded-2xl border border-[#E6DFD3] bg-white p-4"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E7F4EC] text-[#1B4332]">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#1A241E]">{item.title}</h3>
                    <p className="mt-1 text-sm text-[#525E56]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#1B4332] p-8 text-white shadow-xl sm:p-10">
            <span className="inline-block rounded-full bg-[#2D6A4F] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#F4DDA6]">
              Platform Portals
            </span>
            <h3 className="mt-4 font-serif text-2xl font-bold sm:text-3xl">
              Own a Coffee Estate Homestay in Coorg?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#D4E2D9]">
              Switch seamlessly between Traveler, Homestay Owner, and Tourism
              Admin workspaces using our interactive frontend portals.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <Link
                href="/owner"
                className="rounded-xl bg-white px-5 py-3 text-center text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#F3EFE6]"
              >
                Open Owner Dashboard
              </Link>
              <Link
                href="/admin"
                className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Open Admin Panel
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
