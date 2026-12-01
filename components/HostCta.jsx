export default function HostCta() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10">
        <div className="rounded-3xl bg-[#dce1fe] px-8 py-14 sm:px-12 lg:px-16">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            {/* Copy */}
            <div className="max-w-xl">
              <p className="text-xs font-bold tracking-[0.14em] text-[#4f46e5] uppercase">
                Own an architectural studio?
              </p>
              <h2 className="mt-4 text-3xl leading-[1.15] font-bold tracking-tight text-[#161b2e] sm:text-4xl lg:text-[42px]">
                Turn idle hours into high-margin revenue.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-gray-600">
                Over $8.4M paid out to independent studio hosts in 2024. List
                your daylight loft, vocal booth, or green screen soundstage in
                under 10 minutes.
              </p>
            </div>

            {/* Actions */}
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#list-your-studio"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-[#4f46e5] px-7 text-sm font-semibold text-white shadow-lg shadow-[#4f46e5]/25 transition-colors hover:bg-[#4338ca]"
              >
                List Your Studio Now
              </a>
              <a
                href="#earnings-calculator"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-7 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-50"
              >
                Host Earnings Calculator
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
