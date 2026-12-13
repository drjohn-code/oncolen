import Link from "next/link";
import { companies } from "@/content/companies";

export function CompanyList() {
  return (
    <section id="companies" className="py-12">
      <h2 className="text-3xl sm:text-4xl">Our companies</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {companies.map((company) => (
          <li key={company.slug}>
            <Link
              href={`/companies/${company.slug}`}
              className="block h-full rounded-xl border border-foreground/10 p-6 hover:border-foreground/40"
            >
              <p className="eyebrow">{company.focus}</p>
              <h3 className="mt-3 text-2xl">{company.name}</h3>
              <p className="mt-2 text-foreground/80">{company.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
