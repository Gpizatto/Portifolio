import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Controle de Estoque",
    description:
      "Sistema web para controle e rastreabilidade de bobinas de papel. Cadastro, movimentação, histórico, importação via Excel e QR Code.",
    tech: ["JavaScript", "HTML5", "CSS3"],
    repoUrl: "https://github.com/Gpizatto/Controle-de-estoque-completo",
  },
  {
    title: "Bobinas",
    description:
      "Projeto focado no gerenciamento e controle de bobinas, com funcionalidades de cadastro e acompanhamento.",
    tech: ["JavaScript"],
    repoUrl: "https://github.com/Gpizatto/Bobinas",
  },
  {
    title: "MapCon",
    description:
      "Sistema de Mapeamento de Conflitos. Ferramenta para visualização e análise de dados geográficos de conflitos.",
    tech: ["JavaScript"],
    repoUrl: "https://github.com/Gpizatto/MapCon",
  },
  {
    title: "Cadastro de Usuários",
    description:
      "Aplicação de cadastro de usuários construída com React, com funcionalidades de CRUD e interface responsiva.",
    tech: ["JavaScript", "React"],
    repoUrl: "https://github.com/Gpizatto/Cadastro-de-Usu-rios",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projetos" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header centered like reference */}
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
            Projetos em Destaque
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Seleção dos meus melhores trabalhos e projetos desenvolvidos
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
