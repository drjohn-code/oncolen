import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="border-b border-foreground/10">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link href="/">
          <Logo className="h-8 w-auto" />
        </Link>
        <nav className="flex gap-6 text-sm">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
