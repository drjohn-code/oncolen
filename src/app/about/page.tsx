import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight">About {site.name}</h1>
      <p className="mt-4 max-w-2xl text-foreground/80">{site.description}</p>
    </section>
  );
}
