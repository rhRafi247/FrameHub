import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { auth } from "@/app/lib/auth"

export async function DELETE(_request, { params }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  if (!id) {
    return NextResponse.json(
      { message: "Booking ID is required" },
      { status: 400 }
    )
  }

  try {
    const res = await fetch(
      `http://localhost:5000/studio-booking/${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        cache: "no-store",
      }
    )

    const text = await res.text()
    let data = null
    try {
      data = text ? JSON.parse(text) : null
    } catch {
      data = { message: text }
    }

    if (!res.ok) {
      return NextResponse.json(
        data || { message: "Backend failed to delete booking" },
        { status: res.status }
      )
    }

    return NextResponse.json(data ?? { deletedCount: 1 })
  } catch {
    return NextResponse.json(
      { message: "Could not reach backend server at localhost:5000" },
      { status: 502 }
    )
  }
}
