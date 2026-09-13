import { Metadata } from "next";
import { Gallery } from "@/components/gallery";

export const metadata: Metadata = {
  title: "Gallery | Three Arch Inn",
  description:
    "Explore images of Three Arch Inn, our rooms, the Oregon Coast, and the stunning views of Three Arch Rocks in Oceanside, Oregon.",
};

export default function GalleryPage() {
  return (
    <main>
      <Gallery />
    </main>
  );
}
