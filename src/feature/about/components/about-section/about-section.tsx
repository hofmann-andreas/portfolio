import { FadeIn } from "@/components/fade-in/fade-in";
import { Section } from "@/components/section/section";

import { LayerStack } from "../layer-stack/layer-stack";

export function AboutSection() {
  return (
    <Section id="about" revealItems>
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="lg:col-span-6">
          <p className="text-sm text-muted-foreground">About</p>
          <h2 className="mt-6 text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-balance md:text-[40px]">
            I build web apps that tens of thousands of people use every day
          </h2>
          <div className="mt-8 max-w-[56ch] space-y-5 leading-relaxed text-muted-foreground">
            <p>
              Frontend is what I do today, from the interface and login to tests and releases.
              During my apprenticeship I also spent time in SAP Commerce, MuleSoft and SAP, so I
              know what sits behind a shop.
            </p>
            <p>
              Since April 2026 I have also been studying for an Advanced Federal Diploma in IT at
              hftm, alongside my job.
            </p>
          </div>
        </FadeIn>

        <div className="lg:col-span-6">
          <LayerStack />
        </div>
      </div>
    </Section>
  );
}
