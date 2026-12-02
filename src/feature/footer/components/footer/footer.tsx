import { Mail } from "lucide-react";

import { Icon } from "@/components/icon/icon";
import { Link } from "@/components/link/link";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-[15px] font-medium text-foreground">Andreas Hofmann</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Software developer · Bern, Switzerland
            </p>
          </div>

          <div className="flex items-center gap-1">
            {[
              {
                href: GITHUB_URL,
                icon: "github" as const,
                label: "View profile on GitHub",
              },
              {
                href: LINKEDIN_URL,
                icon: "linkedin" as const,
                label: "View profile on LinkedIn",
              },
              { href: `mailto:${CONTACT_EMAIL}`, icon: Mail, label: "Send email" },
            ].map(({ href, icon, label }) => (
              <Link
                key={label}
                href={href}
                shouldOpenInNewWindow={!href.startsWith("mailto")}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-faint transition-colors duration-150 hover:bg-raised hover:text-foreground active:bg-raised active:text-foreground"
              >
                <Icon icon={icon} size={18} strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <div className="flex flex-col gap-2 font-mono text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Andreas Hofmann</p>
            <nav aria-label="Legal" className="flex items-center gap-4">
              <Link href="/privacy" className="text-faint">
                Privacy policy
              </Link>
              <Link href="/privacy#legal-notice" className="text-faint">
                Legal notice
              </Link>
            </nav>
            <p>Built with Next.js and TypeScript</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
