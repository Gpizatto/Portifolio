import { Github, Folder, Code2 } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  repoUrl: string;
  index: number;
}

const ProjectCard = ({ title, description, tech, repoUrl, index }: ProjectCardProps) => {
  const delayClass = [
    "animate-fade-in",
    "animate-fade-in-delay-1",
    "animate-fade-in-delay-2",
    "animate-fade-in-delay-3",
  ][index] || "animate-fade-in";

  return (
    <div
      className={`opacity-0 ${delayClass} group relative rounded-2xl border border-border bg-card p-8 flex flex-col gap-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary/40`}
    >
      {/* Header: icon + title + github */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Folder className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-mono text-lg font-semibold text-foreground">
            {title}
          </h3>
        </div>
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <Github className="w-5 h-5" />
        </a>
      </div>

      {/* Description */}
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mt-auto pt-2">
        {tech.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-accent text-accent-foreground border border-border"
          >
            <Code2 className="w-3 h-3" />
            {t}
          </span>
        ))}
      </div>

      {/* View details link */}
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mt-2 w-fit"
      >
        Ver no GitHub →
      </a>
    </div>
  );
};

export default ProjectCard;
