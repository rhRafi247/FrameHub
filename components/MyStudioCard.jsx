"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Heart, MapPin, Star, Users } from "lucide-react"
import { demoStats } from "@/lib/studioStats"
import { Button } from "@/components/ui/button"
import EditStudioModal from "@/components/EditStudioModal"
import { getTokenFromClient } from "@/app/lib/getTokenFromClient"
import Link from "next/link"

export default function StudioCard({ studio }) {
  const {
    _id,
    title,
    category,
    location,
    capacity,
    hourlyRate,
    overview,
    imageUrl,
    rating,
    reviews,
  } = studio

  const router = useRouter()
  const [saved, setSaved] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const stats =
    rating != null && reviews != null ? { rating, reviews } : demoStats(_id)

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`
    )
    if (!confirmed) return

    try {
      setDeleting(true)
      const token = await getTokenFromClient()
      const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/studio/${_id}`, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`,
        },
      })
      if (res.ok) {
        router.refresh()
      } else {
        alert("Failed to delete studio.")
      }
    } catch (error) {
      console.error(error)
      alert("Could not reach the backend server.")
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      <article className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl">
        {/* Image */}
        <Link href={`/explore-studios/${_id}`}>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={imageUrl}
              alt={title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Category badge */}
            <span className="absolute top-3 left-3 rounded-md bg-[#eef0ff]/95 px-2.5 py-1.5 text-[10px] font-bold tracking-[0.12em] text-[#4f46e5] uppercase backdrop-blur-sm">
              {category}
            </span>

            {/* Save button */}
            <button
              type="button"
              aria-label={saved ? `Unsave ${title}` : `Save ${title}`}
              aria-pressed={saved}
              onClick={(e) => {
                // The card image is wrapped in a Link — don't navigate when
                // toggling the save/favourite heart.
                e.preventDefault()
                e.stopPropagation()
                setSaved((v) => !v)
              }}
              className={`absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-colors ${
                saved ? "text-red-500" : "text-gray-500 hover:text-red-500"
              }`}
            >
              <Heart className={`size-4 ${saved ? "fill-current" : ""}`} />
            </button>

            {/* Rating pill */}
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold shadow-sm">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              <span className="text-gray-900">{stats.rating}</span>
              <span className="font-medium text-gray-400">
                ({stats.reviews})
              </span>
            </span>
          </div>
        </Link>

        {/* Body */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-3 text-xs text-gray-500">
            <span className="flex min-w-0 items-center gap-1.5">
              <MapPin className="size-3.5 shrink-0 text-gray-400" />
              <span className="truncate">{location}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5">
              <Users className="size-3.5 text-gray-400" />
              <span className="whitespace-nowrap">Up to {capacity} crew</span>
            </span>
          </div>

          <h3 className="mt-2.5 truncate text-base font-bold text-[#161b2e]">
            {title}
          </h3>
          <p className="mt-1 truncate text-sm text-gray-500">{overview}</p>

          {/* Price + Action Buttons */}
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-3.5">
            <p className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-gray-900">
                ${hourlyRate}
              </span>
              <span className="text-sm text-gray-500">/ hr</span>
            </p>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[#eef0ff] px-3 text-xs font-bold text-[#4f46e5] transition-colors hover:bg-[#4f46e5] hover:text-white"
                onClick={() => setIsEditOpen(true)}
              >
                Edit
              </Button>

              <Button
                type="button"
                size="sm"
                disabled={deleting}
                onClick={handleDelete}
                className="h-9 cursor-pointer rounded-lg bg-red-50 px-3 text-xs font-bold text-red-600 shadow-none transition-colors hover:bg-red-600 hover:text-white disabled:opacity-50"
              >
                {deleting ? "..." : "Delete"}
              </Button>
            </div>
          </div>
        </div>
      </article>

      {/* Edit Modal */}
      <EditStudioModal
        studio={studio}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
      />
    </>
  )
}
