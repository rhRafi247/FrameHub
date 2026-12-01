import {
  CircleCheck,
  Clock,
  Funnel,
  LogIn,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Video,
} from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Funnel,
    title: "Discover Spaces",
    description:
      "Filter down to exact technical requirements: ceiling clearance, 3-phase power amperage, acoustic NC rating, and camera packages.",
    badgeIcon: CircleCheck,
    badge: "40+ Technical Filters",
  },
  {
    step: "02",
    icon: Clock,
    title: "Select Shoot Hours",
    description:
      "Inspect real-time synchronized host availability calendars. Reserve half-day, full-day, or multi-week production lockouts.",
    badgeIcon: RefreshCw,
    badge: "Real-Time Sync",
  },
  {
    step: "03",
    icon: RotateCcw,
    title: "Book Instantly",
    description:
      "Transparent pricing without surprise line-item fees. Secure payment holding with deposit escrow released only upon successful wrap.",
    badgeIcon: ShieldCheck,
    badge: "Escrow Protection",
  },
  {
    step: "04",
    icon: Video,
    title: "Create & Produce",
    description:
      "Check-in smoothly with smart digital door codes and coordinate with verified on-site stage managers for grip and load-in needs.",
    badgeIcon: LogIn,
    badge: "Frictionless Access",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-[#4f46e5] uppercase">
            Seamless Production Logistics
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">
            How FrameHub Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-500 sm:text-lg">
            Engineered to remove production friction so creative directors, DPs,
            and photographers can focus purely on capture.
          </p>
        </div>

        {/* Step cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ step, icon: Icon, title, description, badgeIcon: BadgeIcon, badge }) => (
            <article
              key={step}
              className="flex flex-col rounded-2xl bg-[#f6f7fd] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-4xl leading-none font-bold tracking-tight text-[#4f46e5]">
                  {step}
                </span>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e7eafe] text-[#4f46e5]">
                  <Icon className="size-5" />
                </span>
              </div>

              <h3 className="mt-7 text-lg font-bold text-[#1f2937]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">
                {description}
              </p>

              <div className="mt-auto pt-6">
                <div className="flex items-center gap-2 border-t border-[#e6e8f8] pt-4 text-[#4f46e5]">
                  <BadgeIcon className="size-4 shrink-0" />
                  <span className="text-xs font-bold">{badge}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
