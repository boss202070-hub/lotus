import Link from "next/link";
import { PHONE } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div><h3>LOTUS ACADEMY</h3><p>A Place to Earn Your Wings.</p></div>
          <div>
            <h3>Quick Links</h3>
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/why-choose-us">Why Choose Us</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact#faq">FAQ</Link>
          </div>
          <div>
            <h3>Courses</h3>
            <Link href="/courses">ACCA</Link>
            <Link href="/courses">11th &amp; 12th Commerce</Link>
            <Link href="/courses">Finance Courses</Link>
            <Link href="/courses">Personality Development</Link>
            <Link href="/courses">Skill Development</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <a href={`tel:+91${PHONE}`}>{PHONE}</a>
            <p>3C Mahavir Colony, near Fab India showroom, Ashok Nagar Main Road, Udaipur, Rajasthan.</p>
            <Link href="/contact">Admission Enquiry</Link>
          </div>
        </div>
        <div className="copy">© 2026 Lotus Academy. All rights reserved.</div>
      </div>
    </footer>
  );
}
