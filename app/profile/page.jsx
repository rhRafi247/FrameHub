import Link from "next/link"
import { headers } from "next/headers"
import { Lock } from "lucide-react"

import { auth } from "@/app/lib/auth"
import ProfileClient from "@/components/ProfileClient"
import { getTokenFromServer } from "@/app/lib/getTokenfromServer"

export const metadata = {
  title: "Profile | FrameHub",
}

async function fetchCount(url, token) {
  try {
    const res = await fetch(url, {
      cache: "no-store",
      headers: { authorization: `Bearer ${token}` },
    })
    if (!res.ok) return null
    const data = await res.json()
    return Array.isArray(data) ? data.length : 0
  } catch {
    return null
  }
}

export default async function Profile() {
  let session = null
  try {
    session = await auth.api.getSession({
      headers: await headers(),
    })
  } catch (error) {
    console.error("profile: session check failed:", error)
  }

  const sessionUser = session?.user

  if (!sessionUser?.email) {
    return (
      <main className="min-h-[calc(100vh-72px)] bg-[#f7f8fc]">
        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-center px-6 py-16 sm:px-10 sm:py-24">
          <div className="w-full max-w-lg rounded-2xl border border-black/5 bg-white p-8 text-center shadow-sm sm:p-10">
            <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#eef0ff] text-[#4f46e5]">
              <Lock className="size-6" />
            </span>
            <p className="mt-5 text-xs font-bold tracking-[0.16em] text-[#4f46e5] uppercase">
              Your Account
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#161b2e] sm:text-3xl">
              Sign in to view your profile
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Sign in to manage your personal details, update your photo, and
              review your activity on FrameHub.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/sign-in"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#4f46e5] px-6 text-sm font-semibold text-white shadow-sm shadow-[#4f46e5]/25 transition-colors hover:bg-[#4338ca]"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 bg-white px-6 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                Create account
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  const email = sessionUser.email
  let token = null
  try {
    token = await getTokenFromServer()
  } catch (error) {
    // Counts fall back to "—" in ProfileClient when the fetch 401s.
    console.error("profile: could not get auth token:", error)
  }
  const [studioCount, bookingCount] = await Promise.all([
    fetchCount(
      `${process.env.NEXT_PUBLIC_APP_URL}/studios/${encodeURIComponent(email)}`,
      token
    ),
    fetchCount(
      `${process.env.NEXT_PUBLIC_APP_URL}/studio-booking/${encodeURIComponent(email)}`,
      token
    ),
  ])

  const createdAtDate = sessionUser.createdAt
    ? new Date(sessionUser.createdAt)
    : null
  const user = {
    name: sessionUser.name || "",
    email,
    image: sessionUser.image || "",
    emailVerified: Boolean(sessionUser.emailVerified),
    createdAt:
      createdAtDate && !Number.isNaN(createdAtDate.getTime())
        ? createdAtDate.toISOString()
        : null,
  }

  return (
    <main className="min-h-[calc(100vh-72px)] bg-[#f7f8fc] py-14 sm:py-16">
      <ProfileClient
        user={user}
        studioCount={studioCount}
        bookingCount={bookingCount}
      />
    </main>
  )
}
