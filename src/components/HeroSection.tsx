import { Github, Linkedin, MessageCircle } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import gustavoPhoto from "@/assets/gustavo-photo.jpeg";

const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative flex items-center justify-center overflow-hidden py-20"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-10">

        {/* Photo */}
        <div className="flex justify-center">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-72 lg:h-72 rounded-full border-2 border-primary/50 animate-pulse-glow overflow-hidden">
            <img
              src={gustavoPhoto}
              alt="Gustavo Pizatto"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Info */}
        <div className="text-center lg:text-left space-y-6 max-w-xl">

          <p className="font-mono text-primary text-xs sm:text-sm tracking-widest uppercase">
            {'// Desenvolvedor Full Stack'}
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-foreground leading-tight">
            Olá, eu sou{" "}
            <span className="text-primary text-glow">Gustavo Pizatto</span>
          </h1>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Transformando ideias em código limpo e funcional.
            Apaixonado por criar soluções que fazem a diferença.
          </p>

          {/* Social Links */}
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">

            <a
              href="https://wa.me/5541992512250"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary border border-border hover:border-primary/50 transition"
            >
              <MessageCircle className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">WhatsApp</span>
            </a>

            <a
              href="https://www.linkedin.com/in/gustavopizatto/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary border border-border hover:border-primary/50 transition"
            >
              <Linkedin className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>

            <a
              href="https://github.com/Gpizatto/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary border border-border hover:border-primary/50 transition"
            >
              <Github className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">GitHub</span>
            </a>

          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-xs text-muted-foreground">scroll</span>
        <div className="w-px h-6 bg-gradient-to-b from-primary/50 to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;