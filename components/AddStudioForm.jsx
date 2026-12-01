"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Check,
  ChevronDown,
  Image as ImageIcon,
  Lock,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"

const categories = [
  "Photo Studio",
  "Film Stage",
  "Sound Stage",
  "Podcast Lounge",
  "Music Suite",
  "Workshop",
  "Green Screen Stage",
  "Rehearsal Room",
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

// Replace with the authenticated user from your session/API
const currentUser = {
  name: "Avery Chen",
  email: "avery.chen@framehub.com",
}

const initialForm = {
  title: "",
  category: "",
  hourlyRate: "",
  deposit: "",
  capacity: "",
  location: "",
  imageUrl: "",
  amenities: [],
  overview: "",
}

const inputBase =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-shadow focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/20 focus:outline-none"

function Field({ label, required, error, hint, children }) {
  return (
    <label className="block">
      <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
        {label}
        {required && (
          <span aria-hidden className="text-[#4f46e5]">
            *
          </span>
        )}
      </span>
      <span className="mt-2 block">{children}</span>
      {error ? (
        <span className="mt-1.5 block text-xs font-semibold text-red-600">
          {error}
        </span>
      ) : hint ? (
        <span className="mt-1.5 block text-xs text-gray-400">{hint}</span>
      ) : null}
    </label>
  )
}

export default function AddStudioForm() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [previewFailed, setPreviewFailed] = useState(false)

  // সিঙ্গেল ইউনিফাইড onChange হ্যান্ডলার (সব ইনপুটের ডেটা অবজেক্ট আকারে সেভ করবে)
  function handleChange(e) {
    const { name, value, type, checked } = e.target

    if (type === "checkbox" && name === "amenities") {
      setFormData((prev) => ({
        ...prev,
        amenities: checked
          ? [...prev.amenities, value]
          : prev.amenities.filter((item) => item !== value),
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }

    // টাইপ করার সাথে সাথে ওই ফিল্ডের এরর রিমুভ করবে
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }

    if (name === "imageUrl") {
      setPreviewFailed(false)
    }
  }

  function validate() {
    const next = {}
    if (formData.title.trim().length < 3)
      next.title = "Add a descriptive title (at least 3 characters)."
    if (!formData.category) next.category = "Choose a studio category."
    if (!(Number(formData.hourlyRate) > 0))
      next.hourlyRate = "Enter a valid hourly rate greater than 0."
    if (formData.deposit === "" || Number(formData.deposit) < 0)
      next.deposit = "Enter a security deposit (use 0 if none)."
    if (!(Number(formData.capacity) >= 1))
      next.capacity = "Max capacity must be at least 1 person."
    if (!formData.location.trim())
      next.location = "Enter the studio location or address."
    if (!/^https?:\/\/.+/i.test(formData.imageUrl.trim()))
      next.imageUrl = "Enter a valid image URL starting with https://"
    if (formData.amenities.length === 0)
      next.amenities = "Select at least one amenity."
    if (formData.overview.trim().length < 20)
      next.overview = "Write at least 20 characters about the space."
    return next
  }

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const data = Object.fromEntries(formData.entries())
    console.log(data)
  }

  function reset() {
    setFormData(initialForm)
    setErrors({})
    setSubmitted(false)
    setPreviewFailed(false)
  }

  const showPreview =
    !previewFailed && /^https?:\/\/.+/i.test(formData.imageUrl.trim())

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
          noValidate
          className="mt-10 rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8"
        >
          {/* Success banner */}
          {submitted && (
            <div
              role="status"
              className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5"
            >
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                <Check className="size-4 shrink-0" strokeWidth={3} />
                <span>
                  &ldquo;{formData.title}&rdquo; was submitted for review.
                </span>
              </p>
              <button
                type="button"
                onClick={reset}
                className="text-sm font-bold text-emerald-800 underline transition-colors hover:text-emerald-900"
              >
                Add another studio
              </button>
            </div>
          )}

          <div className="grid gap-6">
            {/* Title */}
            <Field
              label="Studio title"
              required
              error={errors.title}
              hint="Shown as the headline on your listing card"
            >
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Studio title.."
                aria-invalid={Boolean(errors.title)}
                className={cn(
                  inputBase,
                  errors.title &&
                    "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                )}
              />
            </Field>

            {/* Category + Capacity */}
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Category" required error={errors.category}>
                <span className="relative block">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.category)}
                    className={cn(
                      inputBase,
                      "appearance-none pr-10",
                      errors.category &&
                        "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                    )}
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-gray-400" />
                </span>
              </Field>

              <Field
                label="Max capacity"
                required
                error={errors.capacity}
                hint="People allowed on site at once"
              >
                <input
                  type="number"
                  name="capacity"
                  min={1}
                  value={formData.capacity}
                  onChange={handleChange}
                  placeholder="e.g. 12"
                  aria-invalid={Boolean(errors.capacity)}
                  className={cn(
                    inputBase,
                    errors.capacity &&
                      "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                  )}
                />
              </Field>
            </div>

            {/* Rates */}
            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                label="Hourly rate"
                required
                error={errors.hourlyRate}
                hint="USD per hour"
              >
                <span className="relative block">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-bold text-gray-400"
                  >
                    $
                  </span>
                  <input
                    type="number"
                    name="hourlyRate"
                    min={1}
                    step="1"
                    value={formData.hourlyRate}
                    onChange={handleChange}
                    placeholder="95"
                    aria-invalid={Boolean(errors.hourlyRate)}
                    className={cn(
                      inputBase,
                      "pl-8",
                      errors.hourlyRate &&
                        "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                    )}
                  />
                </span>
              </Field>

              <Field
                label="Security deposit"
                required
                error={errors.deposit}
                hint="Refundable after wrap"
              >
                <span className="relative block">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-bold text-gray-400"
                  >
                    $
                  </span>
                  <input
                    type="number"
                    name="deposit"
                    min={0}
                    step="1"
                    value={formData.deposit}
                    onChange={handleChange}
                    placeholder="500"
                    aria-invalid={Boolean(errors.deposit)}
                    className={cn(
                      inputBase,
                      "pl-8",
                      errors.deposit &&
                        "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                    )}
                  />
                </span>
              </Field>
            </div>

            {/* Location */}
            <Field
              label="Location / Address"
              required
              error={errors.location}
              hint="Exact address is shared only after a booking is confirmed"
            >
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="2140 E 7th St, Los Angeles, CA 90021"
                aria-invalid={Boolean(errors.location)}
                className={cn(
                  inputBase,
                  errors.location &&
                    "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                )}
              />
            </Field>

            {/* Image URL */}
            <Field
              label="Image URL"
              required
              error={errors.imageUrl}
              hint="Direct link to a cover photo (JPG or PNG)"
            >
              <input
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/photo-…"
                aria-invalid={Boolean(errors.imageUrl)}
                className={cn(
                  inputBase,
                  errors.imageUrl &&
                    "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                )}
              />
              {showPreview && (
                <span className="mt-3 block">
                  <Image
                    src={formData.imageUrl}
                    alt="Cover photo preview"
                    unoptimized
                    width={224}
                    height={128}
                    onError={() => setPreviewFailed(true)}
                    className="h-32 w-56 rounded-lg border border-gray-200 object-cover"
                  />
                </span>
              )}
            </Field>

            
            {/* Overview */}
            <Field
              label="Detailed overview"
              required
              error={errors.overview}
              hint={`${formData.overview.trim().length} characters — cover layout, gear included, house rules`}
            >
              <textarea
                rows={5}
                name="overview"
                value={formData.overview}
                onChange={handleChange}
                placeholder="Describe the space, what's included, access instructions, noise restrictions…"
                aria-invalid={Boolean(errors.overview)}
                className={cn(
                  inputBase,
                  "resize-y leading-relaxed",
                  errors.overview &&
                    "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                )}
              />
            </Field>

            {/* Read-only host */}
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
                    value={currentUser.name}
                    readOnly
                    aria-readonly
                    className="mt-2 w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-gray-500 select-none"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-gray-900">Email</span>
                  <input
                    type="email"
                    value={currentUser.email}
                    readOnly
                    aria-readonly
                    className="mt-2 w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-gray-500 select-none"
                  />
                </label>
              </div>
              <p className="mt-3 text-xs text-gray-500">
                Pulled from your FrameHub account and locked to the listing.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-7 text-sm font-semibold text-white shadow-lg shadow-[#4f46e5]/25 transition-colors hover:bg-[#4338ca]"
              >
                Publish Studio
                <Sparkles className="size-4" />
              </button>
              <button
                type="button"
                onClick={reset}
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
