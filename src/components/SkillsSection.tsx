import { Code2, Server, Wrench, Layout } from "lucide-react";

interface SkillItem {
  name: string;
  experience?: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

const categories: SkillCategory[] = [
  {
    title: "Tecnologias Principais",
    icon: <Code2 className="w-5 h-5 text-primary" />,
    skills: [
      { name: "JavaScript", experience: "3 anos" },
      { name: "TypeScript", experience: "1 ano" },
      { name: "HTML5", experience: "3 anos" },
      { name: "CSS3", experience: "3 anos" },
    ],
  },
  {
    title: "Frontend",
    icon: <Layout className="w-5 h-5 text-primary" />,
    skills: [
      { name: "React.js", experience: "2 anos" },
      { name: "Tailwind CSS", experience: "1 ano" },
    ],
  },
  {
    title: "Backend & Banco de Dados",
    icon: <Server className="w-5 h-5 text-primary" />,
    skills: [
      { name: "Node.js", experience: "1 ano" },
      { name: "SQL", experience: "2 anos" },
    ],
  },
  {
    title: "Ferramentas",
    icon: <Wrench className="w-5 h-5 text-primary" />,
    skills: [
      { name: "Git", experience: "3 anos" },
      { name: "GitHub", experience: "3 anos" },
      { name: "VS Code", experience: "3 anos" },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="habilidades" className="py-24 px-6 bg-accent/30">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
            Habilidades & Tecnologias
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Experiência em diversas linguagens, frameworks e ferramentas modernas
          </p>
        </div>

        {/* Grid of categories */}
        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-border bg-card p-8 space-y-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary/40"
            >
              {/* Category header */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="font-mono text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              {/* Skills list */}
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between rounded-lg bg-accent/50 border border-border px-4 py-3"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {skill.name}
                    </span>
                    {skill.experience && (
                      <span className="text-xs text-muted-foreground">
                        {skill.experience}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
