import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Courses from "@/components/Courses";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Courses",
  description: "ACCA, 11th & 12th Commerce, Finance, Personality Development and Skill Development courses at Lotus Academy, Udaipur.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHero title="Our Courses" sub="From professional accounting qualifications to the skills that set you apart." />
      <Courses hideHead />
      <Cta />
    </>
  );
}
