import Link from "next/link";

export default function CourseButton({ course }: { course: string }) {
  return (
    <Link className="btn s" href={`/contact?course=${encodeURIComponent(course)}`}>
      Learn More
    </Link>
  );
}
