import { FileText, Github, GraduationCap, Linkedin, Mail, Twitter, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/site.config";

export type SocialLink = { key: string; label: string; href: string; display: string; icon: LucideIcon; external: boolean };

/** All configured contact links, skipping any left empty in site.config.ts. */
export function getSocialLinks(): SocialLink[] {
  const { email, social, cvUrl } = siteConfig;
  const strip = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const links: (SocialLink | false)[] = [
    !!email && { key: "email", label: "Email", href: `mailto:${email}`, display: email, icon: Mail, external: false },
    !!social.github && { key: "github", label: "GitHub", href: social.github, display: strip(social.github), icon: Github, external: true },
    !!social.linkedin && { key: "linkedin", label: "LinkedIn", href: social.linkedin, display: strip(social.linkedin) === "linkedin.com" ? "Professional profile" : strip(social.linkedin), icon: Linkedin, external: true },
    !!social.x && { key: "x", label: "X / Twitter", href: social.x, display: strip(social.x), icon: Twitter, external: true },
    !!social.scholar && { key: "scholar", label: "Google Scholar", href: social.scholar, display: "Publications", icon: GraduationCap, external: true },
    !!cvUrl && { key: "cv", label: "CV", href: cvUrl, display: "Download CV (PDF)", icon: FileText, external: false },
  ];
  return links.filter(Boolean) as SocialLink[];
}
