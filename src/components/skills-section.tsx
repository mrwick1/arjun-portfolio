import { AboutMe } from "@/data/aboutme";

interface SkillsSectionProps {
  aboutMe: AboutMe;
}

export function SkillsSection({ aboutMe }: SkillsSectionProps) {
  if (!aboutMe.skills && !aboutMe.skillCategories) {
    return null;
  }

  if (aboutMe.skillCategories) {
    return (
      <div className="space-y-4">
        <h2 className="font-serif text-sm tracking-[0.2em] uppercase text-muted-foreground">Skills</h2>
        <div className="space-y-3">
          {aboutMe.skillCategories.map((cat, index) => (
            <div key={index}>
              <p className="text-xs text-muted-foreground mb-1.5">{cat.category}</p>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="text-xs px-2.5 py-1 rounded-full bg-[var(--skill-bg)] text-[var(--skill-text)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="font-serif text-sm tracking-[0.2em] uppercase text-muted-foreground">Skills</h2>
      <div className="flex flex-wrap gap-1.5">
        {aboutMe.skills!.map((skill, index) => (
          <span
            key={index}
            className="text-xs px-2.5 py-1 rounded-full bg-[var(--skill-bg)] text-[var(--skill-text)]"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
