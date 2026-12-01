import {
  ArrowRight,
  AudioWaveform,
  Camera,
  Clapperboard,
  Radio,
} from "lucide-react";

const categories = [
  { title: "Photo Studios", count: "1,240+ spaces", icon: Camera },
  { title: "Sound Stages", count: "480+ spaces", icon: Clapperboard },
  { title: "Podcast Rooms", count: "890+ spaces", icon: Radio },
  { title: "Music Suites", count: "620+ spaces", icon: AudioWaveform },
];

export default function StudioTypes() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#4f46e5] uppercase">
              Disciplines
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#161b2e] lg:text-[42px]">
              Browse by Studio Type
            </h2>
          </div>
          <a
            href="#explore"
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#4f46e5] transition-colors hover:text-[#4338ca] sm:self-auto sm:pb-2"
          >
            View all 24 production categories
            <ArrowRight className="size-4" />
          </a>
        </div>

        {/* Category cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(({ title, count, icon: Icon }) => (
            <a
              key={title}
              href="#explore"
              className="group relative flex min-h-[150px] flex-col overflow-hidden rounded-2xl bg-[#edf0fe] p-5 transition-colors hover:bg-[#e5e9fd]"
            >
              {/* Decorative corner circle */}
              <span
                aria-hidden
                className="pointer-events-none absolute -right-6 -bottom-7 size-24 rounded-full bg-[#dbe1fd] transition-transform duration-300 group-hover:scale-110"
              />

              <span className="relative flex size-12 items-center justify-center rounded-xl bg-white text-[#4f46e5] shadow-sm">
                <Icon className="size-5" />
              </span>

              <div className="relative mt-auto pt-8">
                <h3 className="text-lg font-bold text-[#1f2937]">{title}</h3>
                <p className="mt-1 text-sm text-gray-500">{count}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
