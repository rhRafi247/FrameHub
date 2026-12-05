"use client"

import { useState } from "react"
import { ChevronDown, Image as ImageIcon, Lock, Sparkles } from "lucide-react"
import { authClient } from "@/app/lib/auth-client"

import { getTokenFromClient } from "@/app/lib/getTokenFromClient"


const categories = [
  "Photo Studio",
  "Film Stage",
  "Sound Stage",
  "Podcast Lounge",
  "Music Suite",
  "Workshop",
]

const amenitiesList = [
  "Wi-Fi",
  "Secure Parking",
  "Cyclorama Wall",
  "Green Screen",
  "Blackout Blinds",
  "Soundproofing",
  "Grip & Lighting",
  "3-Phase Power",
  "Loading Dock",
  "Makeup Room",
  "Kitchenette",
  "Climate Control",
  "Private Entrance",
  "Restrooms",
]

const inputBase =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-shadow focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/20 focus:outline-none"

export default function AddStudioForm() {
  const { data: session } = authClient.useSession()
  const [submitState, setSubmitState] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitState(null)

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())
    // Object.fromEntries keeps only the last checkbox — collect them all.
    data.amenities = formData.getAll("amenities")

    setSubmitting(true)
    try {
      const token = await getTokenFromClient()

      const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/studio`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => null)
        setSubmitState({
          type: "error",
          message:
            err?.msg ||
            err?.message ||
            "Could not publish the studio — please try again.",
        })
        return
      }

      setSubmitState({
        type: "success",
        message: "Studio published! It now shows up in My Studios and Explore.",
      })
      e.target.reset()
    } catch {
      setSubmitState({
        type: "error",
        message: "Could not reach the backend — is it running on port 5000?",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="min-h-[calc(100vh-72px)] bg-[#f7f8fe] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-4xl px-6 sm:px-10">
        {/* Header */}
        <header>
          <p className="text-xs font-bold tracking-[0.16em] text-[#4f46e5] uppercase">
            Host your space
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#161b2e] lg:text-[42px]">
            Add a new studio
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-500">
            Tell us about your space and our team will verify it within 24
            hours. Listings with accurate details and photos go live fastest.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="grid gap-6">
            {/* Submit result banner */}
            {submitState && (
              <p
                role={submitState.type === "error" ? "alert" : "status"}
                className={`rounded-xl px-4 py-3 text-sm font-medium ${
                  submitState.type === "error"
                    ? "bg-red-50 text-red-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {submitState.message}
              </p>
            )}

            {/* Title */}
            <label className="block">
              <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                Studio title <span className="text-[#4f46e5]">*</span>
              </span>
              <input
                type="text"
                name="title"
                required
                placeholder="Downtown Daylight Cyclorama Studio"
                className={`mt-2 ${inputBase}`}
              />
              <span className="mt-1.5 block text-xs text-gray-400">
                Shown as the headline on your listing card
              </span>
            </label>

            {/* Category + Capacity */}
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                  Category <span className="text-[#4f46e5]">*</span>
                </span>
                <span className="relative mt-2 block">
                  <select
                    name="category"
                    required
                    defaultValue=""
                    className={`${inputBase} appearance-none pr-10`}
                  >
                    <option value="" disabled>
                      Select a category
                    </option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-gray-400" />
                </span>
              </label>

              <label className="block">
                <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                  Max capacity <span className="text-[#4f46e5]">*</span>
                </span>
                <input
                  type="number"
                  name="capacity"
                  min={1}
                  required
                  placeholder="e.g. 12"
                  className={`mt-2 ${inputBase}`}
                />
                <span className="mt-1.5 block text-xs text-gray-400">
                  People allowed on site at once
                </span>
              </label>
            </div>

            {/* Rates */}
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                  Hourly rate <span className="text-[#4f46e5]">*</span>
                </span>
                <span className="relative mt-2 block">
                  <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-bold text-gray-400">
                    $
                  </span>
                  <input
                    type="number"
                    name="hourlyRate"
                    min={1}
                    required
                    placeholder="95"
                    className={`${inputBase} pl-8`}
                  />
                </span>
                <span className="mt-1.5 block text-xs text-gray-400">
                  USD per hour
                </span>
              </label>

              <label className="block">
                <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                  Security deposit <span className="text-[#4f46e5]">*</span>
                </span>
                <span className="relative mt-2 block">
                  <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-bold text-gray-400">
                    $
                  </span>
                  <input
                    type="number"
                    name="deposit"
                    min={0}
                    required
                    placeholder="500"
                    className={`${inputBase} pl-8`}
                  />
                </span>
                <span className="mt-1.5 block text-xs text-gray-400">
                  Refundable after wrap
                </span>
              </label>
            </div>

            {/* Location */}
            <label className="block">
              <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                Location / Address <span className="text-[#4f46e5]">*</span>
              </span>
              <input
                type="text"
                name="location"
                required
                placeholder="2140 E 7th St, Los Angeles, CA 90021"
                className={`mt-2 ${inputBase}`}
              />
              <span className="mt-1.5 block text-xs text-gray-400">
                Exact address is shared only after a booking is confirmed
              </span>
            </label>

            {/* Contact Email */}
            <label className="block">
              <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                Login Email <span className="text-[#4f46e5]">*</span>
              </span>
              <input
                type="email"
                name="email"
                readOnly
                value={session?.user?.email || ""}
                placeholder="studio@example.com"
                className={`mt-2 ${inputBase}`}
              />
              <span className="mt-1.5 block text-xs text-gray-400">
                Booking inquiries and notifications will be sent here
              </span>
            </label>

            {/* Image URL */}
            <label className="block">
              <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                Image URL <span className="text-[#4f46e5]">*</span>
              </span>
              <input
                type="url"
                name="imageUrl"
                required
                placeholder="https://images.unsplash.com/photo-..."
                className={`mt-2 ${inputBase}`}
              />
              <span className="mt-1.5 block text-xs text-gray-400">
                Direct link to a cover photo (JPG or PNG)
              </span>
            </label>

            {/* Amenities */}
            <fieldset>
              <legend className="flex items-center gap-1 text-sm font-bold text-gray-900">
                Amenities <span className="text-[#4f46e5]">*</span>
              </legend>
              {/* Amenity chips */}
              <div className="mt-3 flex flex-wrap gap-2.5">
                {amenitiesList.map((amenity) => (
                  <label
                    key={amenity}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-300 has-[:checked]:border-[#4f46e5] has-[:checked]:bg-[#eef0ff] has-[:checked]:text-[#4f46e5]"
                  >
                    <input
                      type="checkbox"
                      name="amenities"
                      value={amenity}
                      className="size-4 accent-[#4f46e5]"
                    />
                    {amenity}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Overview */}
            <label className="block">
              <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                Detailed overview <span className="text-[#4f46e5]">*</span>
              </span>
              <textarea
                rows={5}
                name="overview"
                required
                placeholder="Describe the space, what's included, access instructions, noise restrictions…"
                className={`mt-2 resize-y leading-relaxed ${inputBase}`}
              />
            </label>

            {/* Read-only host (নিরাপদভাবে ফর্ম সাবমিশন থেকে বাদ দেওয়া হয়েছে) */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-gray-500 uppercase">
                <Lock className="size-3.5" />
                Listing owner
              </p>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-bold text-gray-900">
                    Full name
                  </span>
                  <input
                    type="text"
                    value={session?.user.name || ""}
                    disabled
                    className="mt-2 w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-gray-500 select-none"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-gray-900">Email</span>
                  <input
                    type="email"
                    value={session?.user.email || ""}
                    disabled
                    className="mt-2 w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-gray-500 select-none"
                  />
                </label>
              </div>
              <p className="mt-3 text-xs text-gray-500">
                Pulled from your account and locked to the listing.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-7 text-sm font-semibold text-white shadow-lg shadow-[#4f46e5]/25 transition-colors hover:bg-[#4338ca] disabled:opacity-60"
              >
                {submitting ? "Publishing…" : "Publish Studio"}
                <Sparkles className="size-4" />
              </button>
              <button
                type="reset"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-gray-200 bg-white px-6 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                Reset
              </button>
              <p className="flex items-center gap-1.5 text-xs text-gray-400 sm:ml-auto">
                <ImageIcon className="size-3.5" />
                Average review time: 24 hours
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
