import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="py-16">
      <h1 className="text-4xl sm:text-6xl">Contact</h1>
      <p className="mt-4 text-foreground/80">Contact details coming soon.</p>
    </section>
  );
}
