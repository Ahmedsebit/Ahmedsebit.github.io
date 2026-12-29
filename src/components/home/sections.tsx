import { siteConfig, type ContactContent, type HeroContent, type HomeSection } from "@/site.config";
import { getPublishedEntries } from "@/lib/content";
import { HeroSection } from "@/components/home/hero";
import { IntroSection } from "@/components/home/intro";
import { ProjectsSection } from "@/components/home/projects";
import { ResearchSection } from "@/components/home/research";
import { EntriesSection } from "@/components/home/entries";
import { AboutSection } from "@/components/home/about";
import { ContactSection } from "@/components/home/contact";
import { FactsSection } from "@/components/home/facts";
import { ExperienceSection } from "@/components/home/experience";
import { SkillsSection } from "@/components/home/skills";
import { PublicationsSection } from "@/components/home/publications";
import { RolesSection } from "@/components/home/roles";

/** Renders a list of homepage sections in order. Used by /explore and every /for/<audience> page. */
export function Sections({ sections, hero, contact }: { sections: HomeSection[]; hero?: HeroContent; contact?: ContactContent }) {
  let n = 0;
  const kicker = (text: string) => (siteConfig.home.numberSections ? `${String(++n).padStart(2, "0")} / ${text}` : text);

  const render = (s: HomeSection) => {
    switch (s.type) {
      case "hero": return <HeroSection key="hero" content={hero} />;
      case "intro": return <IntroSection key="intro" />;
      case "projects": return <ProjectsSection key="projects" kicker={kicker(s.kicker ?? siteConfig.home.projects.kicker)} slugs={s.slugs} title={s.title} description={s.description} />;
      case "research": return <ResearchSection key="research" kicker={kicker(siteConfig.home.research.kicker)} />;
      case "journal": return <EntriesSection key="journal" collection="journal" kicker={kicker(siteConfig.home.journal.kicker)} />;
      case "writing": return <EntriesSection key="writing" collection="writing" kicker={kicker(siteConfig.home.writing.kicker)} />;
      case "about": return <AboutSection key="about" kicker={kicker(siteConfig.home.about.kicker)} />;
      case "contact": return <ContactSection key="contact" kicker={kicker(siteConfig.home.contact.kicker)} content={contact} />;
      case "facts": return <FactsSection key="facts" kicker={kicker("AT A GLANCE")} />;
      case "experience": return <ExperienceSection key="experience" kicker={kicker("EXPERIENCE")} />;
      case "skills": return <SkillsSection key="skills" kicker={kicker("SKILLS")} />;
      case "roles": return <RolesSection key="roles" kicker={kicker("ROLES")} />;
      case "publications": return <PublicationsSection key="publications" kicker={kicker("PATENTS & PUBLICATIONS")} />;
    }
  };

  // Skip sections that would render empty so section numbers stay sequential.
  const hasContent = (s: HomeSection) =>
    s.type === "writing" ? getPublishedEntries("writing").length > 0
    : s.type === "journal" ? getPublishedEntries("journal").length > 0 || (siteConfig.home.journal.showPlaceholderTopics && siteConfig.home.journal.placeholderTopics.length > 0)
    : s.type === "experience" ? siteConfig.experience.length > 0
    : s.type === "skills" ? siteConfig.skills.length > 0
    : s.type === "roles" ? siteConfig.roles.length > 0
    : s.type === "publications" ? siteConfig.publications.length + siteConfig.patents.length > 0
    : true;

  return <>{sections.filter((s) => s.enabled !== false && hasContent(s)).map(render)}</>;
}
