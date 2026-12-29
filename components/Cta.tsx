import Link from "next/link";
import { PHONE } from "@/lib/data";

export default function Cta() {
  return (
    <section className="ctaband">
      <div className="wrap">
        <div className="cta rv">
          <h2>Ready to begin your journey?</h2>
          <p>Talk to us about the right course for you. Admissions are open.</p>
          <div className="row">
            <Link className="btn wh" href="/contact">Admission Enquiry</Link>
            <a className="btn w" href={`tel:+91${PHONE}`}>Call {PHONE}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
