import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Lotus Academy sessions, workshops and classes.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Gallery" sub="Moments from our sessions, workshops and classes." />
      <Gallery hideHead />
      <Cta />
    </>
  );
}
