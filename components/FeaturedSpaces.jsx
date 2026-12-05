"use client"

import { useEffect, useState } from "react"
import SpaceCard from "@/components/SpaceCard"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const filters = [
  { key: "trending", label: "Trending Now" },
  { key: "instant", label: "Instant Book Only" },
  { key: "power", label: "High Power / 3-Phase" },
]

export default function FeaturedSpaces() {
  const [spaces, setSpaces] = useState([])
  const [activeFilter, setActiveFilter] = useState("trending")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFeaturedStudios() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/featured-studios`)
        if (!res.ok) throw new Error("Failed to fetch featured studios")
        const data = await res.json()

        // API ডাটাকে SpaceCard-এর ফরম্যাটে ম্যাপ করা হলো
        const formattedSpaces = (Array.isArray(data) ? data : []).map(
          (studio) => ({
            id: studio._id,
            category: studio.category,
            title: studio.title,
            location: studio.location,
            rating: studio.rating ?? "4.95",
            reviews: studio.reviews ?? 24,
            price: studio.hourlyRate,
            description: studio.overview,
            image: studio.imageUrl,
            instantBook: Boolean(studio.instantBook),
            threePhase: Boolean(studio.threePhase),
          })
        )

        setSpaces(formattedSpaces)
      } catch (error) {
        console.error("Error loading featured studios:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedStudios()
  }, [])

  const visibleSpaces = spaces.filter((space) => {
    if (activeFilter === "instant") return space.instantBook
    if (activeFilter === "power") return space.threePhase
    return true // trending shows everything
  })

  return (
    <section className="bg-[#eef0fe] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10">
        <Carousel
          key={activeFilter}
          opts={{ align: "start", slidesToScroll: 1 }}
          className="w-full"
        >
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

            {/* Filter pills + Carousel controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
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

              {!loading && visibleSpaces.length > 0 && (
                <div className="flex items-center gap-2">
                  <CarouselPrevious className="static inset-auto my-0 size-10 border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50 hover:text-[#4f46e5] disabled:opacity-40" />
                  <CarouselNext className="static inset-auto my-0 size-10 border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50 hover:text-[#4f46e5] disabled:opacity-40" />
                </div>
              )}
            </div>
          </div>

          {/* Cards / Loading / Empty State */}
          {loading ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(3)].map((_, idx) => (
                <div
                  key={idx}
                  className="h-96 animate-pulse rounded-2xl bg-white/70"
                />
              ))}
            </div>
          ) : visibleSpaces.length > 0 ? (
            <div className="mt-10">
              <CarouselContent className="-ml-6 py-2">
                {visibleSpaces.map((space) => (
                  <CarouselItem
                    key={space.id}
                    className="pl-6 sm:basis-1/2 lg:basis-1/3"
                  >
                    <SpaceCard space={space} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-black/5 bg-white p-10 text-center">
              <p className="text-sm font-semibold text-gray-600">
                No studio spaces matched this filter.
              </p>
            </div>
          )}
        </Carousel>
      </div>
    </section>
  )
}
