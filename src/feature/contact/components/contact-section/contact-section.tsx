import { Mail, MapPin } from "lucide-react";

import { Icon } from "@/components/icon/icon";
import { Section } from "@/components/section/section";
import { CONTACT_EMAIL, displayUrl, GITHUB_URL, LINKEDIN_URL } from "@/config/site";

import { ContactData } from "../../types/contact";
import { ContactForm } from "../contact-form/contact-form";
import { ContactMethod } from "../contact-method/contact-method";

const contactMethods: Array<ContactData> = [
  {
    icon: <Icon icon={Mail} size={18} strokeWidth={1.5} />,
    label: "Email",
    ariaLabel: "Send email",
    text: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: <Icon icon="github" size={18} />,
    label: "GitHub",
    ariaLabel: "View GitHub profile",
    text: displayUrl(GITHUB_URL),
    href: GITHUB_URL,
  },
  {
    icon: <Icon icon="linkedin" size={18} />,
    label: "LinkedIn",
    ariaLabel: "View LinkedIn profile",
    text: displayUrl(LINKEDIN_URL),
    href: LINKEDIN_URL,
  },
  {
    icon: <Icon icon={MapPin} size={18} strokeWidth={1.5} />,
    label: "Location",
    text: "Bern, Switzerland",
  },
];

export function ContactSection() {
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="min-w-0 md:col-span-5">
          <p className="max-w-[22ch] text-xl leading-snug text-foreground md:text-2xl">
            Have a role or a project in mind? Write to me
          </p>
          <p className="mt-4 max-w-[48ch] leading-relaxed text-muted-foreground">
            I&apos;m always open to exchanging ideas, discussing interesting projects or exploring
            new opportunities. Use the form or any of the channels below.
          </p>

          <ul className="mt-10 border-t border-border">
            {contactMethods.map((method) => (
              <li key={method.label} className="border-b border-border">
                <ContactMethod method={method} />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col md:col-span-7">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
