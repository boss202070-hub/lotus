import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: "Contact & Admission Enquiry",
  description: "Contact Lotus Academy, Udaipur. Call 8005521088, message us on WhatsApp or send an admission enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" sub="Send an enquiry, call us or message us on WhatsApp." />
      <Contact />
      <Faq />
    </>
  );
}
