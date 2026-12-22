"use client";

import { Mail, MapPin } from "lucide-react";
import { useRef } from "react";

import { Icon } from "@/components/icon/icon";
import { SecurityPrint } from "@/components/pass/security-print";
import { usePassTilt } from "@/components/pass/use-pass-tilt";
import { CONTACT_EMAIL, displayUrl, GITHUB_URL, LINKEDIN_URL } from "@/config/site";

import { ContactData } from "../../types/contact";
import { ContactMethod } from "../contact-method/contact-method";
import { LetterScene } from "../letter-scene/letter-scene";

const contactMethods: ContactData[] = [
  {
    icon: <Icon icon={Mail} size={18} strokeWidth={1.5} />,
    label: "Email",
    ariaLabel: "Send email",
    text: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: <Icon icon="linkedin" size={18} />,
    label: "LinkedIn",
    ariaLabel: "View LinkedIn profile",
    text: displayUrl(LINKEDIN_URL),
    href: LINKEDIN_URL,
  },
  {
    icon: <Icon icon="github" size={18} />,
    label: "GitHub",
    ariaLabel: "View GitHub profile",
    text: displayUrl(GITHUB_URL),
    href: GITHUB_URL,
  },
  {
    icon: <Icon icon={MapPin} size={18} strokeWidth={1.5} />,
    label: "Location",
    text: "Bern, Switzerland",
  },
];

/** The left half of the contact panel: why to write, and the ways to do it without the form. */
export function ContactPass() {
  const stageRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef<HTMLDivElement>(null);
  // Moves only the light here. The panel itself stays straight, in line with the form.
  usePassTilt(stageRef, faceRef);

  return (
    <div ref={stageRef} className="min-w-0 lg:col-span-5">
      <div
        ref={faceRef}
        className="contact-face pass-face pass-ink relative h-full rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none"
      >
        <SecurityPrint />
        <div aria-hidden="true" className="pass-light absolute -inset-1/2" />

        <div className="relative flex h-full flex-col p-5 text-foreground md:p-8">
          <p className="max-w-[20ch] text-2xl leading-tight font-medium tracking-[-0.01em] md:text-[28px]">
            Have a role or a project in mind? Write to me
          </p>
          <p className="mt-3 max-w-[44ch] leading-relaxed text-muted-foreground">
            I&apos;m always open to new opportunities, interesting projects and exchanging ideas.
          </p>

          <LetterScene className="my-6 h-36 w-full md:max-lg:absolute md:max-lg:top-8 md:max-lg:right-8 md:max-lg:my-0 md:max-lg:w-auto lg:my-auto lg:h-46" />

          <ul className="-mb-3 divide-y divide-border border-t border-border md:-mb-4 md:max-lg:mt-14">
            {contactMethods.map((method) => (
              <li key={method.label}>
                <ContactMethod method={method} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
