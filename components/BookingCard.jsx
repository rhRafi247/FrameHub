"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ShieldCheck, Users } from "lucide-react"
import { authClient } from "@/app/lib/auth-client"
import { getTokenFromClient } from "@/app/lib/getTokenFromClient"



const hourOptions = [1, 2, 3, 4, 6, 8, 12]

export default function BookingCard({ hourlyRate, deposit, capacity, studio }) {
  const [hours, setHours] = useState(4)
  const [requested, setRequested] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()

  const rate = Number(hourlyRate) || 0
  const fee = Number(deposit) || 0
  const total = rate * hours

  const handleBooking = async () => {
    setErrorMsg("")
    setSubmitting(true)
    try {
      const { data: session } = await authClient.getSession()
      const userEmail = session?.user?.email
      if (!userEmail) {
        router.push("/sign-in")
        return
      }

      const token = await getTokenFromClient()
      const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/studio-booking`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        // _id is stripped by JSON.stringify (undefined) so booking the same
        // studio twice can't collide; studioId powers the "View Studio" link.
        body: JSON.stringify({
          ...studio,
          _id: undefined,
          studioId: studio._id,
          userEmail,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => null)
        setErrorMsg(data?.msg || data?.message || "Could not add this studio — please try again.")
        return
      }
      setRequested(true)
    } catch {
      setErrorMsg("Could not reach the booking service — is the backend running on port 5000?")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <aside className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
      <p className="flex items-baseline gap-1">
        <span className="text-3xl font-bold tracking-tight text-gray-900">
          ${rate}
        </span>
        <span className="text-sm font-medium text-gray-500">/ hour</span>
      </p>

      {/* Estimate */}
      <div className="mt-5 grid gap-3.5 border-t border-gray-100 pt-5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="hours" className="text-gray-500">
            Duration
          </label>
          <select
            id="hours"
            value={hours}
            onChange={(e) => {
              setHours(Number(e.target.value))
              setRequested(false)
            }}
            className="rounded-lg bg-white border border-gray-200 px-2.5 py-1.5 font-semibold text-gray-900 transition-colors focus:border-[#4f46e5] focus:outline-none"
          >
            {hourOptions.map((h) => (
              <option key={h} value={h}>
                {h} hr
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-gray-500">Estimated total</span>
          <span className="font-bold text-gray-900">${total}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-gray-500">Security deposit</span>
          <span className="font-semibold text-gray-700">${fee}</span>
        </div>
      </div>

      {/* CTA */}
      <button
        type="button"
        disabled={submitting}
        onClick={handleBooking}
        className={`mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60 ${
          requested
            ? "cursor-default bg-[#ecfdf5] text-[#059669]"
            : "bg-[#4f46e5] text-white shadow-sm shadow-[#4f46e5]/25 hover:bg-[#4338ca]"
        }`}
      >
        {requested
          ? "Added to Book List ✓"
          : submitting
            ? "Adding…"
            : "Add to Book List"}
      </button>

      {errorMsg && (
        <p
          role="alert"
          className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
        >
          {errorMsg}
        </p>
      )}

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-gray-400">
        <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-[#4f46e5]" />
        Deposit is fully refunded after checkout. Free cancellation up to 24
        hours before your session.
      </p>

      <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#f7f8fc] px-3 py-2.5 text-xs font-semibold text-gray-600">
        <Users className="size-3.5 text-[#4f46e5]" />
        Up to {capacity} crew
      </div>
    </aside>
  )
}
