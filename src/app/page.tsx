import { CompanyList } from "@/components/sections/CompanyList";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="py-20">
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight">
          Technology against cancer
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-foreground/70">
          {site.description}
        </p>
      </section>
      <CompanyList />
    </>
  );
}
