import { Section } from "@/components/section/section";

import { ContactForm } from "../contact-form/contact-form";
import { ContactPass } from "../contact-pass/contact-pass";

export function ContactSection() {
  return (
    <Section id="contact" title="Contact">
      <div className="contact-panel grid lg:min-h-155 lg:grid-cols-12">
        <ContactPass />
        <div className="flex min-w-0 flex-col rounded-b-2xl border border-t-0 border-border bg-card p-5 md:p-8 lg:col-span-7 lg:rounded-r-2xl lg:rounded-bl-none lg:border-t lg:border-l-0">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
