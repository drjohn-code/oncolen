import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { companies, getCompany } from "@/content/companies";

// Every company page is fully prerendered, so there is no loading state to stream.
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return companies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/companies/[slug]">): Promise<Metadata> {
  const company = getCompany((await params).slug);
  return company ? { title: company.name, description: company.summary } : {};
}

export default async function CompanyPage({
  params,
}: PageProps<"/companies/[slug]">) {
  const company = getCompany((await params).slug);
  if (!company) notFound();

  return (
    <section className="py-16">
      <p className="eyebrow">{company.focus}</p>
      <h1 className="mt-4 text-4xl sm:text-6xl">{company.name}</h1>
      <p className="mt-4 max-w-2xl text-foreground/80">{company.summary}</p>
      <a href={company.url} className="mt-6 inline-block underline">
        Visit {company.name}
      </a>
    </section>
  );
}
