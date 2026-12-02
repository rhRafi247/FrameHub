"use client"

import { useState } from "react"
import Link from "next/link"
import { CalendarCheck, Compass } from "lucide-react"

import BookingListCard from "@/components/BookingListCard"

export default function BookingListClient({
  initialBookings,
  email,
  fetchError,
}) {
  const [deletedIds, setDeletedIds] = useState([])

  const bookings = initialBookings.filter(
    (item) => !deletedIds.includes(item._id)
  )

  const handleDeleted = (id) => {
    setDeletedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  const totalHourlyRate = bookings.reduce(
    (sum, item) => sum + (Number(item.hourlyRate) || 0),
    0
  )
  const totalDeposit = bookings.reduce(
    (sum, item) => sum + (Number(item.deposit) || 0),
    0
  )

  return (
    <div className="mx-auto w-full max-w-[1360px] px-6 py-10 sm:px-10 sm:py-14">
      {/* Page Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[#4f46e5] uppercase">
            My Bookings
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-[#161b2e] sm:text-4xl">
              Booking List
            </h1>
            <span className="rounded-full bg-[#eef0fe] px-3 py-1 text-xs font-bold text-[#4f46e5]">
              {bookings.length} {bookings.length === 1 ? "Studio" : "Studios"}
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-500">
            Showing studio bookings saved for{" "}
            <span className="font-semibold text-gray-700">{email}</span>
          </p>
        </div>

        <Link
          href="/explore-studios"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-5 text-sm font-semibold text-white shadow-sm shadow-[#4f46e5]/25 transition-colors hover:bg-[#4338ca]"
        >
          <Compass className="size-4" />
          Explore More Studios
        </Link>
      </div>

      {/* Summary Strip */}
      {bookings.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
              Total Booked
            </p>
            <p className="mt-1.5 text-2xl font-bold text-[#161b2e]">
              {bookings.length}{" "}
              <span className="text-sm font-medium text-gray-500">
                {bookings.length === 1 ? "space" : "spaces"}
              </span>
            </p>
          </div>
          <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
              Combined Hourly Rate
            </p>
            <p className="mt-1.5 text-2xl font-bold text-[#161b2e]">
              ${totalHourlyRate}
              <span className="text-sm font-medium text-gray-500"> / hr</span>
            </p>
          </div>
          <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
              Total Security Deposits
            </p>
            <p className="mt-1.5 text-2xl font-bold text-[#161b2e]">
              ${totalDeposit}
            </p>
          </div>
        </div>
      )}

      {/* Bookings List or Empty State */}
      {bookings.length > 0 ? (
        <div className="mt-8 grid gap-5">
          {bookings.map((booking, index) => (
            <BookingListCard
              key={booking._id || `${booking.title || "booking"}-${index}`}
              booking={booking}
              onDeleted={handleDeleted}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#eef0ff] text-[#4f46e5]">
            <CalendarCheck className="size-6" />
          </span>
          <h2 className="mt-4 text-lg font-bold text-[#161b2e]">
            {fetchError
              ? "Could not load your booking list"
              : "No studios in your booking list yet"}
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-gray-500">
            {fetchError
              ? "Make sure the studio booking API is running on port 5000 and refresh this page."
              : "Browse our curated creative spaces and add a studio to see your booking details here."}
          </p>
          <Link
            href="/explore-studios"
            className="mt-6 inline-flex h-10 items-center rounded-lg bg-[#4f46e5] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#4338ca]"
          >
            Browse Studios
          </Link>
        </div>
      )}
    </div>
  )
}
