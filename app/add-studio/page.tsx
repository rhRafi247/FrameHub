import type { Metadata } from "next";

import AddStudioForm from "@/components/AddStudioForm";

export const metadata: Metadata = {
  title: "Add New Studio | FrameHub",
  description:
    "List your production space on FrameHub — photo studios, film stages, podcast lounges, music suites, and workshops.",
};

export default function Page() {
  return <AddStudioForm />;
}
