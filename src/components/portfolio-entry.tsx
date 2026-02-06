import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { Portfolio } from "@/data/portfolio";

export function PortfolioEntry({ portfolio }: { portfolio: Portfolio }) {
  return (
    <div className="group">
      {portfolio.imageUrl && (
        <div className="relative aspect-video overflow-hidden rounded-lg mb-4 bg-muted">
          <Image
            src={portfolio.imageUrl}
            alt={portfolio.title}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
            {portfolio.projectUrl && (
              <a
                href={portfolio.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-white/90 text-black text-xs rounded-full hover:bg-white transition-colors flex items-center gap-1.5"
              >
                <ArrowUpRight size={12} />
                Live
              </a>
            )}
            {portfolio.codeUrl && (
              <a
                href={portfolio.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-white/90 text-black text-xs rounded-full hover:bg-white transition-colors flex items-center gap-1.5"
              >
                <Github size={12} />
                Code
              </a>
            )}
          </div>
        </div>
      )}
      <h3 className="font-serif text-md mb-1.5 text-foreground">
        {portfolio.projectUrl ? (
          <a
            href={portfolio.projectUrl}
            className="inline-flex items-center gap-2 hover:text-muted-foreground transition-colors duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            {portfolio.title}
            <ArrowUpRight
              size={14}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
            />
          </a>
        ) : (
          portfolio.title
        )}
      </h3>
      <p className="text-sm text-foreground/70 mb-3">
        {portfolio.description}
      </p>
      {portfolio.technologies && (
        <div className="flex gap-1.5 flex-wrap">
          {portfolio.technologies.map((tech, index) => (
            <span
              key={index}
              className="text-xs px-2.5 py-1 rounded-full bg-[var(--skill-bg)] text-[var(--skill-text)]"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
