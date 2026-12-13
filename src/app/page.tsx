import { CompanyList } from "@/components/sections/CompanyList";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="py-20">
        <h1 className="max-w-3xl text-[2.75rem] sm:text-6xl lg:text-[4.25rem]">
          Technology against cancer
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-foreground/70">
          {site.description}
        </p>
      </section>
      <CompanyList />
    </>
  );
}
