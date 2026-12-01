import FeaturedSpaces from "@/components/FeaturedSpaces"
import Footer from "@/components/Footer"
import HomeBanner from "@/components/HomeBanner"
import HostCta from "@/components/HostCta"
import HowItWorks from "@/components/HowItWorks"
import StudioTypes from "@/components/StudioTypes"

export default function Page() {
  return (
    <>
      <HomeBanner />
      <StudioTypes />
      <FeaturedSpaces />
      <HowItWorks />
      <HostCta />
      <Footer />
    </>
  )
}
