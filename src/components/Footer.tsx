import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const socialLinks = [
    { name: "GitHub", href: "https://github.com/PrasadaVishwesh", icon: Github },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/prasada-vishwesh-7aa59a259", icon: Linkedin },
    { name: "Email", href: "mailto:jprasadvishweshnani@gmail.com", icon: Mail },
    { name: "Portfolio", href: "https://prasada-vishwesh-portfolio.lovable.app/", icon: ExternalLink },
  ];

  return (
    <footer className="border-t border-border bg-background py-10 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-foreground sm:text-2xl">Jatangi Y D M V Prasada Vishwesh</h3>
            <p className="mt-2 text-sm text-muted-foreground">AI Engineer &amp; Generative AI Specialist</p>
            <p className="mt-1 text-xs text-muted-foreground">Greater Noida, India</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {socialLinks.map((link) => (
              <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                <Button variant="ghost" size="icon"><link.icon className="h-4 w-4" /></Button>
              </a>
            ))}
          </div>
          <div className="w-full max-w-xl border-t border-border pt-5 text-center">
            <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Jatangi Y D M V Prasada Vishwesh. All rights reserved.</p>
            <p className="mt-2 text-xs text-muted-foreground">jprasadvishweshnani@gmail.com · +91 6305413841</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;