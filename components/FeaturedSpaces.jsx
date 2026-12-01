"use client";

import { useState } from "react";
import SpaceCard from "@/components/SpaceCard";

const filters = [
  { key: "trending", label: "Trending Now" },
  { key: "instant", label: "Instant Book Only" },
  { key: "power", label: "High Power / 3-Phase" },
];

// Dummy data — replace with API response later
const spaces = [
  {
    id: 1,
    category: "Photo Studio",
    title: "Silver Lake Daylight Cyc & Grip Loft",
    location: "Los Angeles, CA",
    rating: "4.98",
    reviews: 124,
    price: 95,
    description:
      "Corner 18ft cyclorama, grid rigging, 200A 3-phase power, full grip package.",
    image:
      "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=800&q=70",
    instantBook: true,
    threePhase: true,
  },
  {
    id: 2,
    category: "Sound Stage",
    title: "Brooklyn Industrial Soundstage A",
    location: "New York, NY",
    rating: "4.95",
    reviews: 88,
    price: 185,
    description:
      "Soundproofed NC-25 envelope, drive-in roll-up door, 24ft clear grid.",
    image:
      "https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&w=800&q=70",
    instantBook: false,
    threePhase: true,
  },
  {
    id: 3,
    category: "Podcast Room",
    title: "Echo Park Glasshouse Creator Suite",
    location: "Los Angeles, CA",
    rating: "4.92",
    reviews: 64,
    price: 75,
    description:
      "4-person Shure audio desk, Blackmagic ATEM Mini ISO switcher, 4K cams.",
    image:
      "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=800&q=70",
    instantBook: true,
    threePhase: false,
  },
  {
    id: 4,
    category: "Photo Studio",
    title: "Bushwick Blackout Photo Stage",
    location: "Brooklyn, NY",
    rating: "4.90",
    reviews: 57,
    price: 110,
    description:
      "Full blackout drapery, 24ft white cyc wall, Profoto B10 lighting kit.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=70",
    instantBook: true,
    threePhase: true,
  },
  {
    id: 5,
    category: "Music Suite",
    title: "Nashville Writing Room B",
    location: "Nashville, TN",
    rating: "4.97",
    reviews: 143,
    price: 120,
    description:
      "Acoustically treated live room, Steinway grand, Neve 1073 preamps.",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=70",
    instantBook: false,
    threePhase: true,
  },
  {
    id: 6,
    category: "Podcast Room",
    title: "River North Voice-Over Booth",
    location: "Chicago, IL",
    rating: "4.96",
    reviews: 52,
    price: 45,
    description:
      "ISO vocal booth, Neumann TLM 103, treatment to NC-15, Source-Connect.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=70",
    instantBook: true,
    threePhase: false,
  },
];

export default function FeaturedSpaces() {
  const [activeFilter, setActiveFilter] = useState("trending");

  const visibleSpaces = spaces.filter((space) => {
    if (activeFilter === "instant") return space.instantBook;
    if (activeFilter === "power") return space.threePhase;
    return true; // trending shows everything
  });

  return (
    <section className="bg-[#eef0fe] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] text-[#1f2440] uppercase">
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-full bg-[#f97316]"
              />
              Vetted production ready
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#161b2e] lg:text-[42px]">
              Featured Studio Spaces
            </h2>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter studio spaces"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {filters.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeFilter === key}
                onClick={() => setActiveFilter(key)}
                className={
                  activeFilter === key
                    ? "rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#4f46e5] shadow-sm transition-colors"
                    : "rounded-full px-5 py-2.5 text-sm font-semibold text-gray-500 transition-colors hover:text-gray-900"
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSpaces.map((space) => (
            <SpaceCard key={space.id} space={space} />
          ))}
        </div>
      </div>
    </section>
  );
}
