import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-16">
      <h1 className="text-4xl sm:text-6xl">Page not found</h1>
      <Link href="/" className="mt-4 inline-block underline">
        Back to home
      </Link>
    </section>
  );
}
