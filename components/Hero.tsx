import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div>
          <span className="tag">WELCOME TO LOTUS ACADEMY</span>
          <h1>Shape Your Future With Knowledge, Skills &amp; Confidence.</h1>
          <p className="lead">
            Discover professional education, commerce excellence, financial expertise and personality development programs designed to help you achieve your ambitions.
          </p>
          <div className="row">
            <Link className="btn w" href="/courses">Explore Our Courses</Link>
            <Link className="btn wh" href="/contact">Enquire Now</Link>
          </div>
        </div>
        <div className="floatc">Your Journey Towards Excellence Starts Here.</div>
      </div>
    </section>
  );
}
