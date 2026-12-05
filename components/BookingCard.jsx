"use client"

import { useState } from "react"
import { CheckCircle2, ShieldCheck, Users } from "lucide-react"
import { authClient } from "@/app/lib/auth-client"
import { getTokenFromClient } from "@/app/lib/getTokenFromClient"



const hourOptions = [1, 2, 3, 4, 6, 8, 12]

export default function BookingCard({ hourlyRate, deposit, capacity, studio }) {
  const [hours, setHours] = useState(4)
  const [requested, setRequested] = useState(false)

  const rate = Number(hourlyRate) || 0
  const fee = Number(deposit) || 0
  const total = rate * hours

  const {_id, ...restOfStudio} = studio
  const handleBooking = async()=>{
    const { data: session, error } = await authClient.getSession()
    const userEmail = session?.user.email
    console.log(session)
    const bookingData = {
      ...restOfStudio,
      userEmail
    }
    
    const token = await getTokenFromClient();

    const res = fetch('http://localhost:5000/studio-booking', {
      method: "POST",
      headers: {
        'Content-Type':'application/json',
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(bookingData)
    })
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
        onClick={()=>handleBooking()}
        className={`mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors ${
          requested
            ? "cursor-default bg-[#ecfdf5] text-[#059669]"
            : "bg-[#4f46e5] text-white shadow-sm shadow-[#4f46e5]/25 hover:bg-[#4338ca]"
        }`}
      >
        Add to Book List
      </button>

      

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
