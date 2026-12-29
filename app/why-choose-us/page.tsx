import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Why from "@/components/Why";
import Testimonials from "@/components/Testimonials";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description: "Personalized learning, concept-based education and experienced mentorship at Lotus Academy.",
};

export default function WhyPage() {
  return (
    <>
      <PageHero title="Why Choose Us" sub="An approach built around the student, not the syllabus alone." />
      <Why hideHead />
      <Testimonials />
      <Cta />
    </>
  );
}
