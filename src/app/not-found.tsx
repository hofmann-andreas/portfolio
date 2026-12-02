import { Metadata } from "next";

import { ButtonLink } from "@/components/button/button-link/button-link";
import { Link } from "@/components/link/link";

export const metadata: Metadata = {
  title: "404 – Page not found",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: null,
  },
};

const sections = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center px-6 md:px-8">
      <div className="mx-auto w-full max-w-xl">
        <p className="font-mono text-xs text-faint">Error 404</p>
        <h1 className="mt-4 text-[44px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]">
          Page not found
        </h1>
        <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist. It might have been moved or deleted.
        </p>

        <div className="mt-10">
          <ButtonLink href="/" className="inline-flex">
            Back to home
          </ButtonLink>
        </div>

        <div className="mt-16 border-t border-border pt-6">
          <p className="text-sm text-faint">Or go straight to a section</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {sections.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-sm text-muted-foreground hover:text-foreground">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
