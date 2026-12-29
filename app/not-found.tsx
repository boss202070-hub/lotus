import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" sub="The page you are looking for does not exist." />
      <section>
        <div className="wrap" style={{ textAlign: "center" }}>
          <Link className="btn p" href="/">Back to Home</Link>
        </div>
      </section>
    </>
  );
}
