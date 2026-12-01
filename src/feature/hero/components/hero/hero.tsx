import { AccessPass } from "../access-pass/access-pass";
import { HeroActions } from "./hero-actions";

export function HeroSection() {
  return (
    <section id="hero" className="py-16 md:py-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 md:px-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
        <div className="animate-rise-in">
          <p className="text-sm text-muted-foreground">Software developer · Bern, Switzerland</p>

          <h1 className="mt-6 text-[44px] leading-[1.02] font-medium tracking-[-0.03em] md:text-[64px] lg:text-[72px]">
            Andreas
            <br />
            Hofmann
          </h1>

          <p className="mt-6 max-w-136 text-lg leading-relaxed text-muted-foreground">
            I build{" "}
            <a
              href="https://www.interdiscount.ch"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
            >
              interdiscount.ch
            </a>{" "}
            and Supercard, from two-factor login to production support.
          </p>

          <div className="mt-10">
            <HeroActions />
          </div>
        </div>

        <AccessPass />
      </div>
    </section>
  );
}
