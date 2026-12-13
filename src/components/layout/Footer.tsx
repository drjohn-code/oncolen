import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-foreground/10">
      <p className="mx-auto max-w-5xl px-6 py-8 text-sm text-foreground/60">
        © {site.name}
      </p>
    </footer>
  );
}
