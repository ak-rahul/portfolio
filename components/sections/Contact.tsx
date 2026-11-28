import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Ledger, LedgerRow, RowTitle, RowText } from "@/components/ui/Section";
import { socials } from "@/data/site";

const contactLinks = [
  { ...socials.github, Icon: Github, note: "Code for every project on this page" },
  { ...socials.linkedin, Icon: Linkedin, note: "Work history and messages" },
];

export default function Contact() {
  return (
    <section id="contact" className="px-5 sm:px-8 section-rule">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Get in touch</SectionHeading>

        <Reveal>
          <p className="text-lg leading-relaxed max-w-2xl mb-12">
            Questions about a project, a role, or something you&apos;re building?
            Message me on GitHub or LinkedIn. I&apos;m open to full-time roles,
            freelance work and collaborations.
          </p>
        </Reveal>

        <Ledger>
          {contactLinks.map(({ Icon, ...link }) => (
            <LedgerRow key={link.label} href={link.href} label={link.label}>
              {/* Logo + handle on the left, arrow on the right of the same
                  line, so the arrow doesn't drop onto its own row on phones
                  the way a LedgerRow `aside` does. */}
              <div className="flex items-center justify-between gap-4">
                <RowTitle>
                  <span className="inline-flex items-center gap-2.5">
                    <Icon aria-hidden="true" className="h-[1.1rem] w-[1.1rem] shrink-0" />
                    {link.handle}
                  </span>
                </RowTitle>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-muted-foreground transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:text-primary group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5"
                />
              </div>
              <RowText>{link.note}</RowText>
            </LedgerRow>
          ))}
        </Ledger>
      </div>
    </section>
  );
}
