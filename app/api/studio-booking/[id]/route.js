import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { auth } from "@/app/lib/auth"
import { getTokenFromServer } from "@/app/lib/getTokenfromServer"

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
    const email = encodeURIComponent(session.user.email)
    const token = await getTokenFromServer()
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/studio-booking/${encodeURIComponent(id)}?email=${email}`,
      {
        method: "DELETE",
        cache: "no-store",
        headers: {
          authorization: `Bearer ${token}`,
        },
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
