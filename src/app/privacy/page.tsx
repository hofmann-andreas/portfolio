import { Metadata } from "next";
import NextLink from "next/link";
import { ReactNode } from "react";

import { Heading } from "@/components/heading/heading";
import { socialMetadata } from "@/config/metadata";
import { CONTACT_EMAIL, SITE_URL } from "@/config/site";
import { Footer } from "@/feature/footer/components/footer/footer";

const TITLE = "Privacy Policy – Andreas Hofmann";
const DESCRIPTION =
  "What personal data hofmannandreas.com and invest.hofmannandreas.com process, why, who receives it and what rights you have.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, path: "/privacy" }),
};

const LAST_UPDATED = "1 December 2026";

function Block({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-border pt-8">
      <Heading as="h2" type="h3" marginBottom="md">
        {title}
      </Heading>
      <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function List({ items }: { items: Array<ReactNode> }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-faint">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 ease-out hover:decoration-foreground"
    >
      {children}
    </a>
  );
}

const Mail = () => (
  <a
    href={`mailto:${CONTACT_EMAIL}`}
    className="text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 ease-out hover:decoration-foreground"
  >
    {CONTACT_EMAIL}
  </a>
);

export default function PrivacyPage() {
  return (
    <>
      <main className="px-6 py-16 md:px-8 md:py-24">
        <div className="mx-auto w-full max-w-2xl">
          <NextLink
            href="/"
            className="text-sm text-muted-foreground underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground hover:underline"
          >
            ← Back to hofmannandreas.com
          </NextLink>

          <h1 className="mt-8 text-[40px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[52px]">
            Privacy Policy
          </h1>
          <p className="mt-4 font-mono text-xs text-faint">Last updated {LAST_UPDATED}</p>

          <p className="mt-8 leading-relaxed text-muted-foreground">
            This page explains which personal data this website and the investment calculator at
            invest.hofmannandreas.com process, why, who receives it and what rights you have. Both
            are run by a private person in Switzerland, so the Swiss Federal Act on Data Protection
            (FADP) applies. Neither sets cookies.
          </p>

          <div className="mt-12 flex flex-col gap-10">
            <Block title="1. Who is responsible">
              <p>
                Andreas Hofmann, Bern, Switzerland
                <br />
                Email: <Mail />
              </p>
              <p>Write to this address for any question about your data.</p>
            </Block>

            <Block title="2. Hosting and server logs">
              <p>
                The site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.
                When you open a page, your browser sends technical data that Vercel processes to
                deliver the site and keep it secure:
              </p>
              <List
                items={[
                  "IP address",
                  "date and time of the request",
                  "the page requested and the referring page",
                  "browser, operating system and device type (user agent)",
                ]}
              />
              <p>
                Vercel processes this data under its own{" "}
                <ExternalLink href="https://vercel.com/legal/privacy-notice">
                  privacy notice
                </ExternalLink>{" "}
                and keeps it for the periods set there. Requests may be handled in data centres in
                Europe or the USA. Vercel is certified under the Swiss-U.S. Data Privacy Framework,
                which the Swiss Federal Council recognises as providing adequate data protection.
              </p>
            </Block>

            <Block title="3. Performance measurement (Vercel Speed Insights)">
              <p>
                To see how fast the site loads, it uses Vercel Speed Insights. On each page view it
                records loading metrics (Core Web Vitals) together with the page, network speed,
                browser, device type, operating system and country. It uses no cookies and no
                identifier, so page views can&apos;t be linked into a visit or to you as a person.
                Recipient and transfer: Vercel Inc., USA, as in section 2.
              </p>
              <p>
                You can prevent this measurement by blocking scripts from{" "}
                <span className="font-mono text-sm">/_vercel/</span> with a content blocker. The
                site works the same without it.
              </p>
            </Block>

            <Block title="4. Contact form and email">
              <p>
                When you use the contact form or write to <Mail />, I process your name, email
                address, message and the time it was sent, only to read and answer your request.
              </p>
              <p>
                The form sends your message through a server function on Vercel, which does not
                store it, as an email to my mailbox. The message then passes through these
                providers:
              </p>
              <List
                items={[
                  <>
                    <span className="text-foreground">Porkbun LLC, USA</span>: hosts the mailbox for{" "}
                    {CONTACT_EMAIL}. Porkbun states that it protects international transfers with
                    appropriate safeguards such as standard contractual clauses (
                    <ExternalLink href="https://porkbun.com/legal/agreement/privacy_policy">
                      privacy policy
                    </ExternalLink>
                    ).
                  </>,
                  <>
                    <span className="text-foreground">Google LLC, USA</span>: messages are forwarded
                    to my Gmail account. Google is certified under the Swiss-U.S. Data Privacy
                    Framework (
                    <ExternalLink href="https://policies.google.com/privacy">
                      privacy policy
                    </ExternalLink>
                    ).
                  </>,
                ]}
              />
              <p>
                I delete messages once the conversation is over, at the latest 12 months after the
                last contact, unless we agree to keep in touch.
              </p>
            </Block>

            <Block title="5. Data stored in your browser">
              <p>
                The site saves two entries in your browser&apos;s local storage. They identify no
                one and stay on your device: your light or dark mode choice (
                <span className="font-mono text-sm text-foreground">theme</span>, only when you use
                the switch) and when you last sent the contact form (
                <span className="font-mono text-sm text-foreground">contact_last_submit</span>, to
                prevent repeat sends for 60 seconds). You can delete them at any time by clearing
                this site&apos;s data in your browser.
              </p>
            </Block>

            <Block title="6. Links to other websites">
              <p>
                The site links to GitHub, LinkedIn and other websites. No data is sent to them until
                you click a link. From then on, the privacy policy of that website applies.
              </p>
            </Block>

            <Block id="investment-calculator" title="7. Investment calculator">
              <p>
                The investment calculator at invest.hofmannandreas.com is also run by me and hosted
                by Vercel. Only section 2 applies to it: Vercel processes the same technical data
                when you open it.
              </p>
              <p>
                Everything you enter stays on your device. The calculator works entirely in your
                browser, sends nothing you type to a server and stores nothing in your browser. It
                has no contact form and uses no Speed Insights or other measurement.
              </p>
            </Block>

            <Block title="8. Your rights">
              <p>Under the FADP you can:</p>
              <List
                items={[
                  "ask which personal data about you I process (right of access)",
                  "have incorrect data corrected",
                  "have your data deleted or its processing restricted",
                  "object to processing",
                  "receive data you gave me in a common electronic format",
                ]}
              />
              <p>
                Email <Mail /> to use these rights. You can also complain to the Federal Data
                Protection and Information Commissioner (FDPIC),{" "}
                <ExternalLink href="https://www.edoeb.admin.ch">www.edoeb.admin.ch</ExternalLink>.
              </p>
            </Block>

            <Block title="9. Changes">
              <p>
                I update this page when the site changes. The date at the top shows the current
                version.
              </p>
            </Block>

            <Block id="legal-notice" title="Legal notice">
              <p>
                Andreas Hofmann
                <br />
                Bern, Switzerland
                <br />
                Email: <Mail />
              </p>
              <p>
                This is a personal portfolio. It sells nothing and does not offer services for a
                fee.
              </p>
            </Block>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
