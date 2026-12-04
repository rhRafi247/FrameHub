"use client"

import { useState } from "react"
import { Aperture, LogOut, Menu, X } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { signOut, useSession } from "@/app/lib/auth-client"

const navLinks = [
  { label: "Home", href: "/", active: true },
  { label: "Explore Studios", href: "/explore-studios" },
  { label: "Booking List", href: "/booking-list" },
  { label: "My Studio", href: "/my-studio" },
  { label: "About Us", href: "#about" },
]

function UserAvatar({ user, failedImageSrc, onImageError }) {
  const showImage = Boolean(user?.image && failedImageSrc !== user.image)
  const initial = (user?.name || user?.email || "U")
    .trim()
    .charAt(0)
    .toUpperCase()

  if (showImage) {
    return (
      // User photo URLs from sign-up can come from any host not listed in next.config.ts.
      // eslint-disable-next-line @next/next/no-img-element
      <Link href={'/profile'}>
        <img
        src={user.image}
        alt={user.name || "User avatar"}
        onError={() => onImageError(user.image)}
        className="size-8 shrink-0 rounded-full border border-gray-200 object-cover"
      />
      </Link>
    )
  }

  return (
    <span
      aria-hidden="true"
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#eef0ff] text-xs font-bold text-[#4f46e5]"
    >
      {initial}
    </span>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [failedImageSrc, setFailedImageSrc] = useState(null)
  const router = useRouter()
  const { data: session, isPending } = useSession()
  const user = session?.user

  const handleSignOut = async () => {
    await signOut()
    setOpen(false)
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1360px] items-center justify-between gap-6 px-6 sm:px-10 lg:h-[72px]">
        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#111827] text-white">
            <Aperture className="size-4.5" strokeWidth={2.25} />
          </span>
          <span className="text-lg font-bold tracking-tight text-gray-900">
            FrameHub
          </span>
          <span className="hidden rounded-md bg-[#eef0ff] px-2 py-1 text-[10px] font-bold tracking-[0.12em] text-[#4f46e5] uppercase sm:inline">
            Marketplace
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ label, href, active }) => (
            <a
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "rounded-lg bg-[#eef0ff] px-3.5 py-2 text-sm font-semibold text-[#4f46e5]"
                  : "rounded-lg px-3.5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
              }
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          {isPending ? (
            <div
              aria-hidden="true"
              className="h-9 w-36 animate-pulse rounded-lg bg-gray-100"
            />
          ) : user ? (
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50/70 py-1 pr-3 pl-1">
                <UserAvatar
                  user={user}
                  failedImageSrc={failedImageSrc}
                  onImageError={setFailedImageSrc}
                />
                <span className="max-w-[140px] truncate text-sm font-semibold text-gray-800">
                  {user.name || user.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                aria-label="Sign out"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
              >
                <LogOut className="size-4" />
                <span>Sign out</span>
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="inline-flex h-9 items-center rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex h-9 items-center rounded-lg bg-[#4f46e5] px-4 text-sm font-semibold text-white shadow-sm shadow-[#4f46e5]/25 transition-colors hover:bg-[#4338ca]"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100 lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-black/5 bg-white px-6 pt-2 pb-4 lg:hidden">
          {navLinks.map(({ label, href, active }) => (
            <Link
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={
                active
                  ? "block rounded-lg bg-[#eef0ff] px-3 py-2.5 text-sm font-semibold text-[#4f46e5]"
                  : "block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
              }
            >
              {label}
            </Link>
          ))}

          <div className="mt-3 flex flex-col gap-2 border-t border-black/5 pt-3">
            {isPending ? (
              <div
                aria-hidden="true"
                className="h-10 w-full animate-pulse rounded-lg bg-gray-100"
              />
            ) : user ? (
              <>
                <div className="flex items-center gap-2.5 rounded-lg bg-gray-50 px-3 py-2">
                  <UserAvatar
                    user={user}
                    failedImageSrc={failedImageSrc}
                    onImageError={setFailedImageSrc}
                  />
                  <span className="truncate text-sm font-semibold text-gray-800">
                    {user.name || user.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                >
                  <LogOut className="size-4" />
                  <span>Sign out</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                >
                  Sign in
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-[#4f46e5] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4338ca]"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
