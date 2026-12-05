import Image from "next/image"
import Link from "next/link"
import { CircleCheck, Heart, MapPin, Star } from "lucide-react"

export default function SpaceCard({ space }) {
  const {
    id,
    category,
    title,
    location,
    rating,
    reviews,
    price,
    description,
    image,
  } = space

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-xl">
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-md bg-black/55 px-2.5 py-1 text-[10px] font-bold tracking-[0.1em] text-white uppercase backdrop-blur-sm">
          {category}
        </span>
        <span className="absolute top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#4f46e5] shadow-sm">
          <CircleCheck className="size-3.5" />
          Verified Host
        </span>
        <button
          type="button"
          aria-label={`Save ${title}`}
          className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65"
        >
          <Heart className="size-4.5" />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-sm text-gray-500">
            <MapPin className="size-4 shrink-0" />
            <span className="truncate">{location}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1 text-sm">
            <Star className="size-4 fill-[#f59e0b] text-[#f59e0b]" />
            <span className="font-bold text-gray-900">{rating}</span>
            <span className="text-gray-400">({reviews})</span>
          </span>
        </div>

        <h3 className="mt-2.5 text-lg leading-snug font-bold text-[#161b2e]">
          {title}
        </h3>
        <p className="mt-1.5 truncate text-sm text-gray-500">{description}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
            <p className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-gray-900">${price}</span>
              <span className="text-sm text-gray-500">/ hr</span>
            </p>
            <Link
              href={id ? `/explore-studios/${id}` : "#"}
              className="rounded-lg bg-[#eef0ff] px-4 py-2.5 text-sm font-bold text-[#4f46e5] transition-colors hover:bg-[#e0e4ff]"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
