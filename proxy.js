import { NextResponse } from "next/server"
import { auth } from "@/app/lib/auth"

export async function proxy(request) {
  // A failed session lookup (e.g. the database is unreachable from this
  // deployment) must not 500 the page — send the user to sign-in instead.
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    })
    if (!session) {
      return NextResponse.redirect(new URL("/sign-in", request.url))
    }
  } catch (error) {
    console.error("proxy: session check failed:", error)
    return NextResponse.redirect(new URL("/sign-in", request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/profile", "/my-studio", "/booking-list"],
}
