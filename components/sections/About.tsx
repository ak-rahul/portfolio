import { Reveal } from "@/components/ui/Reveal";
import {
  SectionHeading,
  SubHeading,
  Ledger,
  LedgerRow,
  RowTitle,
  RowText,
} from "@/components/ui/Section";
import { experience, education } from "@/data/about";

export default function About() {
  return (
    <section id="about" className="px-5 sm:px-8 section-rule">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>About</SectionHeading>

        <Reveal className="space-y-5 max-w-2xl">
          <p className="text-lg leading-relaxed">
            I&apos;m an <span className="font-medium">Agentic AI Intern at Bosch</span>{" "}
            and an M.Tech student in Data Science &amp; AI at CUSAT. Most of what
            I build is agentic: LLM applications where agents plan a task, call
            tools and pass results to each other.
          </p>
          <p className="text-lg leading-relaxed">
            I work mostly with{" "}
            <span className="text-primary font-medium">LangChain</span>,{" "}
            <span className="text-primary font-medium">LangGraph</span> and{" "}
            <span className="text-primary font-medium">RAG</span>, and ship with
            Docker and GitHub Actions. Before Bosch I did NLP research at NIT
            Calicut, where my event-recognition model reached 95.4% micro-F1.
          </p>
          <p className="text-lg leading-relaxed">
            My own work ranges from <span className="font-medium">DrRepo</span>, a
            multi-agent platform that audits GitHub repositories, to{" "}
            <span className="font-medium">banana-bench</span>, an open-source
            optimization benchmark suite on PyPI.
          </p>
        </Reveal>

        <SubHeading className="mt-16">Experience</SubHeading>
        <Ledger>
          {experience.map((job) => (
            <LedgerRow key={job.org} label={job.period}>
              <RowTitle>
                {job.role}
                <span className="text-muted-foreground font-normal"> · {job.org}</span>
              </RowTitle>
              <RowText>{job.summary}</RowText>
            </LedgerRow>
          ))}
        </Ledger>

        <SubHeading className="mt-16">Education</SubHeading>
        <Ledger>
          {education.map((edu) => (
            <LedgerRow key={edu.degree} label={edu.period}>
              <RowTitle>{edu.degree}</RowTitle>
              <RowText>
                {edu.school} · {edu.detail}
              </RowText>
            </LedgerRow>
          ))}
        </Ledger>
      </div>
    </section>
  );
}
