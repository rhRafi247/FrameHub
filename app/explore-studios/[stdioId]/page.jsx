import { cache } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  LayoutGrid,
  MapPin,
  Star,
  Users,
  Wallet,
} from "lucide-react";

import BookingCard from "@/components/BookingCard";
import StudioCard from "@/components/StudioCard";
import { demoStats } from "@/lib/studioStats";
import { getTokenFromServer } from "@/app/lib/getTokenfromServer"


const API_URL = "http://localhost:5000/studio/";

// Cached per-request so the page and generateMetadata share one fetch.
const getStudio = cache(async (id) => {
  

  try {
    const token = await getTokenFromServer()
    
    const res = await fetch(`${API_URL}${id}`, { cache: "no-store",
      headers: {
        authorization: `Bearer ${token}`
      }
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    console.error("Could not reach studio API at localhost:5000");
    return null;
  }
});

async function getSimilarStudios(studio) {
  try {
    const res = await fetch(API_URL, { cache: "no-store" });
    if (!res.ok) return [];
    const all = await res.json();
    if (!Array.isArray(all)) return [];

    const others = all.filter((s) => s._id !== studio._id);
    const sameCategory = others.filter((s) => s.category === studio.category);
    const rest = others.filter((s) => s.category !== studio.category);

    return [...sameCategory, ...rest].slice(0, 4);
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { stdioId } = await params;
  const studio = await getStudio(stdioId);

  return {
    title: studio ? `${studio.title} | FrameHub` : "Studio Not Found | FrameHub",
  };
}

export default async function StudioDetails({ params }) {
  const { stdioId } = await params;
  const studio = await getStudio(stdioId);

  if (!studio) return notFound();

  const stats =
    studio.rating != null && studio.reviews != null
      ? { rating: studio.rating, reviews: studio.reviews }
      : demoStats(studio._id);

  const similar = await getSimilarStudios(studio);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    studio.location || ""
  )}`;

  const specs = [
    {
      icon: Users,
      label: "Max capacity",
      value: `Up to ${studio.capacity} crew`,
    },
    {
      icon: Wallet,
      label: "Security deposit",
      value: `$${studio.deposit}`,
    },
    {
      icon: LayoutGrid,
      label: "Category",
      value: studio.category,
    },
    {
      icon: MapPin,
      label: "Location",
      value: studio.location,
    },
  ];

  return (
    <>
      <main className="min-h-screen bg-[#f7f8fc]">
        <div className="mx-auto w-full max-w-[1360px] px-6 py-8 sm:px-10 sm:py-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500"
          >
            <Link
              href="/explore-studios"
              className="font-semibold text-[#4f46e5] transition-colors hover:text-[#4338ca]"
            >
              Explore Studios
            </Link>
            <ChevronRight className="size-3.5 text-gray-400" />
            <span>{studio.category}</span>
            <ChevronRight className="size-3.5 text-gray-400" />
            <span className="truncate text-gray-900">{studio.title}</span>
          </nav>

          {/* Header */}
          <div className="mt-6">
            <span className="inline-flex rounded-md bg-[#eef0ff] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#4f46e5] uppercase">
              {studio.category}
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#161b2e] sm:text-4xl">
              {studio.title}
            </h1>
            <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-gray-400" />
                {studio.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-gray-900">{stats.rating}</span>
                <span className="text-gray-400">({stats.reviews} reviews)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="size-4 text-gray-400" />
                Up to {studio.capacity} crew
              </span>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl sm:aspect-[21/9]">
            {studio.imageUrl ? (
              <Image
                src={studio.imageUrl}
                alt={studio.title}
                fill
                priority
                sizes="(max-width: 1360px) 100vw, 1360px"
                className="object-cover"
              />
            ) : (
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-br from-[#eef0fe] to-[#dbe1fd]"
              />
            )}
            <span className="absolute bottom-4 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold shadow-sm backdrop-blur-sm">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              <span className="text-gray-900">{stats.rating}</span>
              <span className="font-medium text-gray-400">
                ({stats.reviews})
              </span>
            </span>
          </div>

          {/* Content + booking */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="flex flex-col gap-6 lg:col-span-2">
              {/* Overview */}
              <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-lg font-bold text-[#161b2e]">
                  About this studio
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {studio.overview}
                </p>
              </section>

              {/* Specs */}
              <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-lg font-bold text-[#161b2e]">
                  Studio specs
                </h2>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                  {specs.map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3.5 rounded-xl bg-[#f7f8fc] px-4 py-3.5"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#4f46e5] shadow-sm">
                        <Icon className="size-4.5" />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-xs font-medium text-gray-400">
                          {label}
                        </dt>
                        <dd className="truncate text-sm font-bold text-gray-900">
                          {value}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </section>

              {/* Location */}
              <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-lg font-bold text-[#161b2e]">Location</h2>
                <p className="mt-3.5 flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="size-4 shrink-0 text-[#4f46e5]" />
                  {studio.location}
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex h-10 items-center rounded-lg bg-[#eef0ff] px-4 text-sm font-bold text-[#4f46e5] transition-colors hover:bg-[#e0e4ff]"
                >
                  Open in Google Maps
                </a>
              </section>
            </div>

            {/* Booking card */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <BookingCard
                hourlyRate={studio.hourlyRate}
                deposit={studio.deposit}
                capacity={studio.capacity}
                studio={studio}
              />
            </div>
          </div>

          {/* Similar studios */}
          {similar.length > 0 && (
            <section className="mt-14">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-2xl font-bold tracking-tight text-[#161b2e]">
                  Similar studios
                </h2>
                <Link
                  href="/explore-studios"
                  className="text-sm font-semibold text-[#4f46e5] transition-colors hover:text-[#4338ca]"
                >
                  View all
                </Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {similar.map((item) => (
                  <StudioCard key={item._id} studio={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>


    </>
  );
}
