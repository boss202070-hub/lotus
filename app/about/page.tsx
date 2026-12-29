import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import About from "@/components/About";
import Director from "@/components/Director";
import Journey from "@/components/Journey";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Lotus Academy, our mission and vision, and our director Kumud Dangi.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" sub="Our story, our mission and the vision that guides every class." />
      <About />
      <Director />
      <Journey />
      <Cta />
    </>
  );
}
