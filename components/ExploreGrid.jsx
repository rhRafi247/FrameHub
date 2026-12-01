"use client"

import { useMemo, useState } from "react"
import { RotateCcw, Tag } from "lucide-react"

import StudioCard from "@/components/StudioCard"

const priceOptions = [
  { value: "", label: "Any Price" },
  { value: "50", label: "≤ $50/hr" },
  { value: "100", label: "≤ $100/hr" },
  { value: "200", label: "≤ $200/hr" },
  { value: "350", label: "≤ $350/hr" },
]

const selectClasses =
  "appearance-none rounded-lg border border-gray-200 bg-white py-2 pr-8 pl-3 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-300 focus:border-[#4f46e5] focus:outline-none"

export default function ExploreGrid({ studios }) {
  const [maxPrice, setMaxPrice] = useState("")
  const [type, setType] = useState("all")

  const categories = useMemo(
    () => [...new Set(studios.map((s) => s.category).filter(Boolean))],
    [studios]
  )

  // Area badge — e.g. "Banani, Dhaka" → "Dhaka"
  const area = useMemo(() => {
    const cities = [
      ...new Set(
        studios
          .map((s) => (s.location || "").split(",").pop()?.trim())
          .filter(Boolean)
      ),
    ]
    return cities.length > 1
      ? `${cities.length} areas`
      : cities[0] || "All areas"
  }, [studios])

  const filtered = studios.filter((studio) => {
    if (type !== "all" && studio.category !== type) return false
    if (maxPrice && Number(studio.hourlyRate) > Number(maxPrice)) return false
    return true
  })

  const resetAll = () => {
    setMaxPrice("")
    setType("all")
  }

  const hasFilters = maxPrice !== "" || type !== "all"

  return (
    <div className="mx-auto w-full max-w-[1360px] px-6 py-10 sm:px-10 sm:py-14">
      {/* Header + filters */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-[#161b2e] sm:text-3xl">
            Showing <span className="text-[#4f46e5]">{filtered.length}</span>{" "}
            Creative Studios
          </h1>
          <span className="rounded-full bg-[#eef0fe] px-3 py-1.5 text-xs font-semibold text-gray-500">
            {area}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Price filter */}
          <label className="relative">
            <span className="sr-only">Filter by hourly price</span>
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className={`${selectClasses} pr-8`}
            >
              {priceOptions.map(({ value, label }) => (
                <option key={label} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          {/* Category filter */}
          <label className="relative">
            <span className="sr-only">Filter by studio type</span>
            <Tag className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#4f46e5]" />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className={`${selectClasses} pr-8 pl-8`}
            >
              <option value="all">All Types</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          {/* Reset */}
          <button
            type="button"
            onClick={resetAll}
            disabled={!hasFilters}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-gray-500 transition-colors hover:text-[#4f46e5] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-gray-500"
          >
            <RotateCcw className="size-3.5" />
            Reset All
          </button>
        </div>
      </div>

      {/* Cards */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((studio) => (
            <StudioCard key={studio._id} studio={studio} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
          <p className="text-lg font-bold text-[#161b2e]">
            No studios match your filters
          </p>
          <p className="mt-1.5 text-sm text-gray-500">
            Try a higher price cap or clear the filters to see everything.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-6 inline-flex h-10 items-center rounded-lg bg-[#4f46e5] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#4338ca]"
          >
            Reset All
          </button>
        </div>
      )}
    </div>
  )
}
