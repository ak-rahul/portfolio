import { skillCategories, otherTools } from "@/data/skills";
import { SectionHeading, Ledger, LedgerRow } from "@/components/ui/Section";

export default function Skills() {
  return (
    <section id="skills" className="px-5 sm:px-8 section-rule">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Skills</SectionHeading>

        <Ledger>
          {skillCategories.map((cat) => (
            <LedgerRow key={cat.name} label={cat.name}>
              <div className="chip-row text-lg leading-relaxed">
                {cat.skills.map((skill) => (
                  <span key={skill} className="chip-dot">
                    {skill}
                  </span>
                ))}
              </div>
            </LedgerRow>
          ))}
        </Ledger>

        <p className="text-muted-foreground text-sm mt-8 leading-relaxed max-w-2xl">
          <span className="text-foreground font-medium">Also used:</span>{" "}
          {otherTools.join(", ")}.
        </p>
      </div>
    </section>
  );
}
