import { Github, Linkedin, MessageCircle, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        

        

        <div className="flex gap-4">
          <a href="https://wa.me/5541992512250" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <MessageCircle className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/gustavopizatto/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="https://github.com/Gpizatto/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>);

};

export default Footer;