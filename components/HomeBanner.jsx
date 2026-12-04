import Link from "next/link"
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronDown,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react"

const searchFields = [
  {
    icon: MapPin,
    label: "Location",
    value: "Los Angeles, CA",
  },
  {
    icon: CalendarDays,
    label: "Shoot Date",
    value: "Oct 24 – Oct 26",
  },
  {
    icon: SlidersHorizontal,
    label: "Creative Need",
    value: "All Studio Disciplines",
    chevron: true,
  },
]

export default function HomeBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-[#05070f] text-white">
      {/* Background image */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[#05070f] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/19102538/pexels-photo-19102538.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
      />

      {/* Legibility overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#05070f] via-[#05070f]/85 to-[#05070f]/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05070f] via-transparent to-[#05070f]/45" />
      <div className="absolute inset-0 -z-10 bg-[#0b1020]/35 mix-blend-multiply" />

      <div className="mx-auto flex min-h-[820px] w-full max-w-[1360px] flex-col px-6 pt-28 pb-10 sm:px-10 lg:pt-36">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7b500] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#141414] uppercase">
            <Building2 className="size-3.5" strokeWidth={2.5} />
            Downtown LA Featured
          </span>
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide backdrop-blur-sm">
            Stage B • 12,000 sq ft
          </span>
        </div>

        {/* Headline */}
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.04] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          The Apex Cinema Soundstage & LED Volume
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          40ft seamless Cyc wall, DMX Arri SkyPanels, Alexa Mini LF camera
          packages ready. Discover 4,800+ vetted production spaces engineered
          for visionary filmmakers and photographers.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/explore-studios"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#4f46e5] px-6 text-sm font-semibold text-white shadow-lg shadow-[#4f46e5]/30 transition-colors hover:bg-[#4338ca]"
          >
            Explore Studios
            <ArrowRight className="size-4" />
          </Link>
          <a
            href="#host"
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <Building2 className="size-4" />
            Host Your Space
          </a>
        </div>

        {/* Search bar */}
        <div className="mt-auto pt-16">
          <div className="rounded-2xl bg-white p-2 shadow-2xl shadow-black/40">
            <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-0">
              {searchFields.map(({ icon: Icon, label, value, chevron }) => (
                <div
                  key={label}
                  className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-gray-50 md:rounded-none md:border-r md:border-gray-200 md:hover:bg-transparent"
                >
                  <Icon className="size-5 shrink-0 text-[#1f2937]" />
                  <div className="min-w-0">
                    <p className="text-[10px] leading-tight font-semibold tracking-[0.1em] text-gray-500 uppercase">
                      {label}
                    </p>
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {value}
                    </p>
                  </div>
                  {chevron && (
                    <ChevronDown className="ml-auto size-4 shrink-0 text-gray-400" />
                  )}
                </div>
              ))}

              <button
                type="button"
                className="mt-1 inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#4338ca] md:mt-0 md:ml-3"
              >
                <Search className="size-4" />
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
