"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Aperture,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Trash2,
  Users,
  Wallet,
} from "lucide-react"
import { authClient } from "@/app/lib/auth-client"
import { getTokenFromClient } from "@/app/lib/getTokenFromClient"

export default function BookingListCard({ booking, onDeleted }) {
  const {
    _id,
    studioId,
    title,
    category,
    location,
    capacity,
    hourlyRate,
    deposit,
    overview,
    imageUrl,
    status,
  } = booking

  const router = useRouter()
  const [imgFailed, setImgFailed] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const rate = Number(hourlyRate) || 0
  const fee = Number(deposit) || 0
  const showImage = Boolean(imageUrl) && !imgFailed

  const handleDelete = async () => {
    setDeleting(true)
    setErrorMsg("")

    try {
      // ১. লগইন করা ইউজারের সেশন থেকে ইমেইল নেওয়া
      const { data: session } = await authClient.getSession()
      const userEmail = session?.user?.email

      if (!userEmail) {
        setErrorMsg("Please log in first to delete this booking.")
        setDeleting(false)
        return
      }

      // ২. বুকিংয়ের _id এবং ইউজারের email দুটোই ব্যাকএন্ডে পাঠানো
      const token = await getTokenFromClient()
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_APP_URL}/studio-booking/${_id}?email=${encodeURIComponent(userEmail)}`,
        {
          method: "DELETE",
          credentials: "include",
          headers: {
            authorization: `Bearer ${token}`
          }
        }
      )

      const data = await res.json()

      if (res.ok && data.deletedCount > 0) {
        // ৩. প্যারেন্ট স্টেট থাকলে আপডেট করবে এবং পেজ রিফ্রেশ করবে
        if (onDeleted) {
          onDeleted(_id)
        }
        router.refresh()
      } else {
        setErrorMsg("Could not delete. Make sure this booking belongs to your account.")
      }
    } catch (err) {
      setErrorMsg("Something went wrong while deleting.")
      console.error(err)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg sm:flex-row">
      {/* Studio Image */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-gray-100 sm:aspect-auto sm:w-64 md:w-72">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={title || "Booked studio"}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full min-h-44 w-full items-center justify-center bg-[#eef0ff] text-[#4f46e5]">
            <Aperture className="size-10 opacity-60" />
          </div>
        )}

        {category && (
          <span className="absolute top-3 left-3 rounded-md bg-[#eef0ff]/95 px-2.5 py-1.5 text-[10px] font-bold tracking-[0.12em] text-[#4f46e5] uppercase backdrop-blur-sm">
            {category}
          </span>
        )}
      </div>

      {/* Booking Details */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] px-2.5 py-1 text-xs font-semibold text-[#059669]">
              <CheckCircle2 className="size-3.5" />
              {status || "Booked"}
            </span>

            {location && (
              <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-medium text-gray-500">
                <MapPin className="size-3.5 shrink-0 text-gray-400" />
                <span className="truncate">{location}</span>
              </span>
            )}
          </div>

          <h2 className="mt-3 text-lg font-bold tracking-tight text-[#161b2e] sm:text-xl">
            {title || "Untitled Studio"}
          </h2>

          {overview && (
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-500">
              {overview}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-gray-600 sm:text-sm">
            {capacity != null && (
              <span className="inline-flex items-center gap-1.5">
                <Users className="size-4 text-[#4f46e5]" />
                Up to {capacity} crew
              </span>
            )}
            {deposit != null && (
              <span className="inline-flex items-center gap-1.5">
                <Wallet className="size-4 text-[#4f46e5]" />${fee} refundable
                deposit
              </span>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold tracking-tight text-gray-900">
              ${rate}
            </span>
            <span className="text-sm font-medium text-gray-500">/ hour</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={studioId ? `/explore-studios/${studioId}` : "/explore-studios"}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#eef0ff] px-4 py-2.5 text-sm font-bold text-[#4f46e5] transition-colors hover:bg-[#e0e4ff]"
            >
              {studioId ? "View Studio" : "Explore Studios"}
              <ArrowUpRight className="size-4" />
            </Link>

            <button
              type="button"
              disabled={deleting}
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 className="size-4" />
              <span>{deleting ? "Deleting..." : "Delete"}</span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
          >
            {errorMsg}
          </p>
        )}
      </div>
    </article>
  )
}