import { auth } from "@/app/lib/auth"
import { headers } from "next/headers"
import Link from "next/link"
import { Building2, Plus } from "lucide-react"
import MyStudioCard from "@/components/MyStudioCard"
import { getTokenFromServer } from "@/app/lib/getTokenfromServer"


export default async function MyStudio() {
  let session = null
  try {
    session = await auth.api.getSession({
      headers: await headers(),
    })
  } catch (error) {
    console.error("my-studio: session check failed:", error)
  }

  const userEmail = session?.user?.email
  let studios = []

  if (userEmail) {
    try {
      const token = await getTokenFromServer()
      const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/studios/${userEmail}`, {
        cache: "no-store",
        headers: {
          authorization: `Bearer ${token}`
        }
      })
      if (res.ok) {
        const data = await res.json()
        studios = Array.isArray(data) ? data : []
      }
    } catch (error) {
      console.error("Failed to fetch studios:", error)
    }
  }

  return (
    <section className="min-h-[calc(100vh-72px)] bg-[#f7f8fc] py-14 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        {/* Header Section */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-200/80 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#4f46e5] uppercase">
              Host Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#161b2e] sm:text-4xl">
              My Studios
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage your listed creative spaces ({studios.length}{" "}
              {studios.length === 1 ? "studio" : "studios"} listed)
            </p>
          </div>

          <Link
            href="/add-studio"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-5 text-sm font-semibold text-white shadow-md shadow-[#4f46e5]/20 transition-colors hover:bg-[#4338ca]"
          >
            <Plus className="size-4" />
            Add New Studio
          </Link>
        </div>

        {/* Content / Grid Section */}
        {studios.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {studios.map((item) => (
              <MyStudioCard studio={item} key={item._id} />
            ))}
          </div>
        ) : (
          /* Empty State (যদি কোনো স্টুডিও অ্যাড করা না থাকে) */
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-[#eef0ff] text-[#4f46e5]">
              <Building2 className="size-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#161b2e]">
              No studios listed yet
            </h3>
            <p className="mt-1.5 max-w-sm text-sm text-gray-500">
              You haven&apos;t added any studio spaces yet. List your first
              space and start receiving bookings.
            </p>
            <Link
              href="/add-studio"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#4f46e5] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#4338ca]"
            >
              <Plus className="size-4" />
              List Your First Studio
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
