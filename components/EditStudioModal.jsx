"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronDown, Save, X } from "lucide-react"
import { getTokenFromClient } from "@/app/lib/getTokenFromClient"

const categories = [
  "Photo Studio",
  "Film Stage",
  "Sound Stage",
  "Podcast Lounge",
  "Music Suite",
  "Workshop",
]

const inputBase =
  "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm text-gray-900 placeholder:text-gray-400 transition-shadow focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/20 focus:outline-none"

export default function EditStudioModal({ studio, isOpen, onClose }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  async function handleUpdate(e) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const updatedData = Object.fromEntries(formData.entries())

    try {
      const token = await getTokenFromClient()
      console.log(token)

      const res = await fetch(`http://localhost:5000/studio/${studio._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatedData),
      })

      if (res.ok) {
        onClose() // মডাল বন্ধ করবে
        router.refresh() // পেজের ডাটা সাথে সাথে রিফ্রেশ করবে
      } else {
        alert("Failed to update studio.")
      }
    } catch (error) {
      console.error("Update error:", error)
      alert("Something went wrong while updating.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#4f46e5] uppercase">
              Update Listing
            </p>
            <h2 className="mt-1 text-xl font-bold text-[#161b2e]">
              Edit Studio Details
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex size-8 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleUpdate} className="mt-5 grid gap-4">
          {/* Title */}
          <label className="block">
            <span className="text-xs font-bold text-gray-800">Studio title</span>
            <input
              type="text"
              name="title"
              defaultValue={studio.title}
              required
              className={`mt-1.5 ${inputBase}`}
            />
          </label>

          {/* Category + Capacity */}
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-bold text-gray-800">Category</span>
              <span className="relative mt-1.5 block">
                <select
                  name="category"
                  defaultValue={studio.category}
                  required
                  className={`${inputBase} appearance-none pr-9`}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-gray-400" />
              </span>
            </label>

            <label className="block">
              <span className="text-xs font-bold text-gray-800">Max capacity</span>
              <input
                type="number"
                name="capacity"
                defaultValue={studio.capacity}
                min={1}
                required
                className={`mt-1.5 ${inputBase}`}
              />
            </label>
          </div>

          {/* Rates */}
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-bold text-gray-800">
                Hourly rate ($)
              </span>
              <input
                type="number"
                name="hourlyRate"
                defaultValue={studio.hourlyRate}
                min={1}
                required
                className={`mt-1.5 ${inputBase}`}
              />
            </label>

            <label className="block">
              <span className="text-xs font-bold text-gray-800">
                Security deposit ($)
              </span>
              <input
                type="number"
                name="deposit"
                defaultValue={studio.deposit}
                min={0}
                required
                className={`mt-1.5 ${inputBase}`}
              />
            </label>
          </div>

          {/* Location */}
          <label className="block">
            <span className="text-xs font-bold text-gray-800">
              Location / Address
            </span>
            <input
              type="text"
              name="location"
              defaultValue={studio.location}
              required
              className={`mt-1.5 ${inputBase}`}
            />
          </label>

          {/* Image URL */}
          <label className="block">
            <span className="text-xs font-bold text-gray-800">Image URL</span>
            <input
              type="url"
              name="imageUrl"
              defaultValue={studio.imageUrl}
              required
              className={`mt-1.5 ${inputBase}`}
            />
          </label>

          {/* Overview */}
          <label className="block">
            <span className="text-xs font-bold text-gray-800">
              Detailed overview
            </span>
            <textarea
              rows={3}
              name="overview"
              defaultValue={studio.overview}
              required
              className={`mt-1.5 resize-y ${inputBase}`}
            />
          </label>

          {/* Actions */}
          <div className="mt-2 flex items-center justify-end gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-xs font-bold text-gray-700 transition-colors hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-[#4f46e5] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#4f46e5]/20 transition-colors hover:bg-[#4338ca] disabled:opacity-50"
            >
              <Save className="size-3.5" />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}