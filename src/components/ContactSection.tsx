import { Mail, MessageCircle, Github, Linkedin } from "lucide-react";

const contactItems = [
  {
    icon: <Mail className="w-6 h-6 text-primary" />,
    label: "Email",
    value: "gustavopizatto@hotmail.com",
    href: "mailto:gustavopizatto@hotmail.com",
  },
  {
    icon: <MessageCircle className="w-6 h-6 text-primary" />,
    label: "WhatsApp",
    value: "+55 41 99251-2250",
    href: "https://wa.me/5541992512250",
  },
  {
    icon: <Github className="w-6 h-6 text-primary" />,
    label: "GitHub",
    value: "@Gpizatto",
    href: "https://github.com/Gpizatto",
  },
  {
    icon: <Linkedin className="w-6 h-6 text-primary" />,
    label: "LinkedIn",
    value: "Gustavo Pizatto",
    href: "https://www.linkedin.com/in/gustavopizatto/",
  },
];

const ContactSection = () => {
  return (
    <section id="contato" className="py-24 px-6 bg-accent/30">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
            Vamos Conversar?
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Entre em contato comigo através de qualquer uma das plataformas abaixo
          </p>
        </div>

        {/* Contact cards grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="font-mono text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {item.label}
                </p>
                <p className="text-muted-foreground text-sm mt-0.5">
                  {item.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Footer text */}
        <p className="text-center text-muted-foreground text-xs mt-12 max-w-lg mx-auto">
          Estou sempre aberto a discutir novos projetos, ideias criativas ou oportunidades para fazer parte da sua visão.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
