import { headers } from "next/headers"

import { auth } from "@/app/lib/auth"
import BookingListClient from "@/components/BookingListClient"
import { getTokenFromServer } from "@/app/lib/getTokenfromServer"

export const metadata = {
  title: "Booking List | FrameHub",
}

export default async function BookingList() {
  let session = null
  try {
    session = await auth.api.getSession({
      headers: await headers(),
    })
  } catch (error) {
    console.error("booking-list: session check failed:", error)
  }
  const email = session?.user?.email

  let bookings = []
  let fetchError = false

  // No session (or lookup failed) — skip the fetch and let the client
  // render its signed-out / empty state instead of requesting
  // /studio-booking/undefined.
  if (email) {
    try {
      const token = await getTokenFromServer()

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_APP_URL}/studio-booking/${encodeURIComponent(email)}`,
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
