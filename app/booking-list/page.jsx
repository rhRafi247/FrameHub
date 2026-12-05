import Link from "next/link"
import { headers } from "next/headers"
import { Lock } from "lucide-react"

import { auth } from "@/app/lib/auth"
import BookingListClient from "@/components/BookingListClient"
import { getTokenFromServer } from "@/app/lib/getTokenfromServer"

export const metadata = {
  title: "Booking List | FrameHub",
}

export default async function BookingList() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  const email = session?.user?.email

  let bookings = []
  let fetchError = false

  try {
    const token = await getTokenFromServer()

    const res = await fetch(
      `http://localhost:5000/studio-booking/${encodeURIComponent(email)}`,
      { cache: "no-store",
        headers: {
          authorization: `Bearer ${token}`
        }
      }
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
