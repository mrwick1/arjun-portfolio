import { Experience } from "@/data/experience";

export function ExperienceEntry({ experience }: { experience: Experience }) {
  return (
    <div className="grid grid-cols-4 gap-x-2">
      <span className="text-xs text-muted-foreground mt-1 hidden sm:block">{experience.date}</span>
      <div className="col-span-4 sm:col-span-3 flex flex-col">
        <div className="sm:hidden text-xs text-muted-foreground mb-1">{experience.date}</div>
        <h3 className="text-base font-serif text-foreground">
          {experience.title} —{" "}
          {experience.companyUrl ? (
            <a
              href={experience.companyUrl}
              className="hover:text-muted-foreground transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {experience.company}
            </a>
          ) : (
            experience.company
          )}
        </h3>
        {experience.advisor && (
          <p className="text-sm text-muted-foreground leading-relaxed italic mt-2">
            Advisor: {experience.advisor}
          </p>
        )}
        {experience.manager && (
          <p className="text-sm text-muted-foreground leading-relaxed italic mt-2">
            Manager: {experience.manager}
          </p>
        )}
        {experience.description && (
          Array.isArray(experience.description) ? (
            <ul className="mt-3 space-y-2 list-disc list-outside pl-4">
              {experience.description.map((item, index) => (
                <li key={index} className="text-sm text-foreground/70 leading-relaxed marker:text-muted-foreground/50">
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-foreground/70 leading-relaxed mt-2">
              {experience.description}
            </p>
          )
        )}
      </div>
    </div>
  );
}
