import { Education } from "@/data/education";

export function EducationEntry({ education }: { education: Education }) {
  return (
    <div>
      <div className="grid grid-cols-4 gap-x-2 mb-2">
        <span className="text-xs text-muted-foreground mt-1 hidden sm:block">{education.year}</span>
        <div className="col-span-4 sm:col-span-3">
          <div className="sm:hidden text-xs text-muted-foreground mb-1">{education.year}</div>
          <h3 className="text-base mb-1 font-serif text-foreground">{education.institution}</h3>
          <p className="text-sm text-foreground/70">{education.degree}</p>
          {education.advisor && (
            <p className="text-sm text-muted-foreground mt-2 italic">
              Advisor: {education.advisor}
            </p>
          )}
          {education.thesis && (
            <p className="text-sm text-muted-foreground mt-2 italic">
              Thesis:{" "}
              {education.thesisUrl ? (
                <a
                  href={education.thesisUrl}
                  className="hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {education.thesis}
                </a>
              ) : (
                education.thesis
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
