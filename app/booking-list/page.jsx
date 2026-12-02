import Link from "next/link"
import { headers } from "next/headers"
import { Lock } from "lucide-react"

import { auth } from "@/app/lib/auth"
import BookingListClient from "@/components/BookingListClient"

export const metadata = {
  title: "Booking List | FrameHub",
}

export default async function BookingList() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  const email = session?.user?.email

  if (!email) {
    return (
      <main className="min-h-screen bg-[#f7f8fc]">
        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-center px-6 py-16 sm:px-10 sm:py-24">
          <div className="w-full max-w-lg rounded-2xl border border-black/5 bg-white p-8 text-center shadow-sm sm:p-10">
            <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#eef0ff] text-[#4f46e5]">
              <Lock className="size-6" />
            </span>
            <p className="mt-5 text-xs font-bold tracking-[0.16em] text-[#4f46e5] uppercase">
              Your Bookings
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#161b2e] sm:text-3xl">
              Sign in to view your booking list
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Sign in to see all the production studios you&apos;ve added to
              your booking list, along with rates and crew capacity.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/sign-in"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#4f46e5] px-6 text-sm font-semibold text-white shadow-sm shadow-[#4f46e5]/25 transition-colors hover:bg-[#4338ca]"
              >
                Sign in
              </Link>
              <Link
                href="/explore-studios"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 bg-white px-6 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                Explore Studios
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  let bookings = []
  let fetchError = false

  try {
    const res = await fetch(
      `http://localhost:5000/studio-booking/${encodeURIComponent(email)}`,
      { cache: "no-store" }
    )
    if (res.ok) {
      const data = await res.json()
      bookings = Array.isArray(data) ? data : []
    } else {
      fetchError = true
    }
  } catch {
    fetchError = true
    console.error("Could not reach studio booking API at localhost:5000")
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc]">
      <BookingListClient
        initialBookings={bookings}
        email={email}
        fetchError={fetchError}
      />
    </main>
  )
}
