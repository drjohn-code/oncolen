import Link from "next/link";
import { companies } from "@/content/companies";

export function CompanyList() {
  return (
    <section id="companies" className="py-12">
      <h2 className="text-2xl font-semibold tracking-tight">Our companies</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {companies.map((company) => (
          <li key={company.slug}>
            <Link
              href={`/companies/${company.slug}`}
              className="block h-full rounded-xl border border-foreground/10 p-6 hover:border-foreground/40"
            >
              <p className="text-sm text-foreground/60">{company.focus}</p>
              <h3 className="mt-1 text-lg font-semibold">{company.name}</h3>
              <p className="mt-2 text-foreground/80">{company.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
