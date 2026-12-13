// One entry per company. Adding an entry here adds its card, page and sitemap URL.
export type Company = {
  slug: string;
  name: string;
  focus: string;
  summary: string;
  url: string;
};

export const companies: Company[] = [
  {
    slug: "cytogent",
    name: "Cytogent",
    focus: "Drug-resistant cancer",
    summary:
      "Helps drug teams decide which experiments to run next against drug-resistant cancer.",
    url: "https://cytogent.com",
  },
  {
    slug: "cervixel",
    name: "Cervixel",
    focus: "Cervical cancer",
    summary:
      "Developing RapidCan, a CRISPR-based rapid test for cervical cancer.",
    url: "https://cervixel.com",
  },
];

export const getCompany = (slug: string) =>
  companies.find((company) => company.slug === slug);
