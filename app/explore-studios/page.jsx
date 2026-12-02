import ExploreGrid from "@/components/ExploreGrid"


export default async function ExploreStudios() {
  let studios = []

  try {
    const res = await fetch("http://localhost:5000/studio/", {
      cache: "no-store",
    })
    if (res.ok) studios = await res.json()
  } catch {
    // API offline — render the page with an empty list instead of crashing.
    console.error("Could not reach studio API at localhost:5000")
  }
  console.log(studios)

  return (
    <>
      <main className="min-h-screen bg-[#f7f8fc]">
        <ExploreGrid studios={Array.isArray(studios) ? studios : []} />
      </main>

    </>
  )
}
